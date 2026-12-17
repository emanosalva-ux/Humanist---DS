# Mapeo de tokens a Tailwind 4 y Paper

> Generado por `tokens/build.mjs` (`npm run tokens`): no editar a mano.

**Regla:** el nombre del token en Paper es el de la clase de Tailwind (`--bg-page` → `bg-page`). La variable de Paper vive en `:root` y el grupo estricto de Tailwind apunta a ella, así cada token solo genera clases en las propiedades que le corresponden (`bg-page` existe, `text-page` no).

**Total:** 760 tokens · Primitivo: 462 · Semántico: 298

- **Primitivo:** variable `--hs-*`. Sin clase y fuera de Paper.
- **Semántico:** nombre en Paper (con su tipo), variable del tema de Tailwind y clases que genera.
- **Valor:** Light y Desktop (base, diseño a 1440 px). **Otro modo:** Dark (sistema en oscuro o `data-theme="dark"`) o Mobile (por debajo de 820px).

## Primitivos · color (211)

| Token | Variable | Valor | Otro modo |
|---|---|---|---|
| `color/primary/50` | `--hs-color-primary-50` | #fafbfc |  |
| `color/primary/100` | `--hs-color-primary-100` | #e8edf1 |  |
| `color/primary/200` | `--hs-color-primary-200` | #d3dce5 |  |
| `color/primary/300` | `--hs-color-primary-300` | #a5b8c9 |  |
| `color/primary/400` | `--hs-color-primary-400` | #7995af |  |
| `color/primary/500` | `--hs-color-primary-500` | #4c7194 |  |
| `color/primary/600` | `--hs-color-primary-600` | #1f4e79 |  |
| `color/primary/700` | `--hs-color-primary-700` | #193e61 |  |
| `color/primary/800` | `--hs-color-primary-800` | #132f49 |  |
| `color/primary/900` | `--hs-color-primary-900` | #0c1f30 |  |
| `color/neutral/50` | `--hs-color-neutral-50` | #f9f9fa |  |
| `color/neutral/75` | `--hs-color-neutral-75` | #f4f5f7 |  |
| `color/neutral/100` | `--hs-color-neutral-100` | #eff0f2 |  |
| `color/neutral/200` | `--hs-color-neutral-200` | #e5e7eb |  |
| `color/neutral/300` | `--hs-color-neutral-300` | #d1d5dc |  |
| `color/neutral/400` | `--hs-color-neutral-400` | #99a1af |  |
| `color/neutral/500` | `--hs-color-neutral-500` | #6a7282 |  |
| `color/neutral/600` | `--hs-color-neutral-600` | #4a5565 |  |
| `color/neutral/700` | `--hs-color-neutral-700` | #364153 |  |
| `color/neutral/750` | `--hs-color-neutral-750` | #2a3547 |  |
| `color/neutral/800` | `--hs-color-neutral-800` | #1e2939 |  |
| `color/neutral/850` | `--hs-color-neutral-850` | #162030 |  |
| `color/neutral/900` | `--hs-color-neutral-900` | #101828 |  |
| `color/neutral/1000` | `--hs-color-neutral-1000` | #080c14 |  |
| `color/red/50` | `--hs-color-red-50` | #fef2f2 |  |
| `color/red/100` | `--hs-color-red-100` | #ffe2e2 |  |
| `color/red/200` | `--hs-color-red-200` | #ffc9c9 |  |
| `color/red/300` | `--hs-color-red-300` | #ffa2a2 |  |
| `color/red/400` | `--hs-color-red-400` | #ff6467 |  |
| `color/red/500` | `--hs-color-red-500` | #fb2c36 |  |
| `color/red/600` | `--hs-color-red-600` | #e7000b |  |
| `color/red/700` | `--hs-color-red-700` | #c10007 |  |
| `color/red/800` | `--hs-color-red-800` | #9f0712 |  |
| `color/red/900` | `--hs-color-red-900` | #82181a |  |
| `color/red/950` | `--hs-color-red-950` | #460809 |  |
| `color/orange/50` | `--hs-color-orange-50` | #fff7ed |  |
| `color/orange/100` | `--hs-color-orange-100` | #ffedd4 |  |
| `color/orange/200` | `--hs-color-orange-200` | #ffd6a8 |  |
| `color/orange/300` | `--hs-color-orange-300` | #ffb86a |  |
| `color/orange/400` | `--hs-color-orange-400` | #ff8904 |  |
| `color/orange/500` | `--hs-color-orange-500` | #ff6900 |  |
| `color/orange/600` | `--hs-color-orange-600` | #f54a00 |  |
| `color/orange/700` | `--hs-color-orange-700` | #ca3500 |  |
| `color/orange/800` | `--hs-color-orange-800` | #9f2d00 |  |
| `color/orange/900` | `--hs-color-orange-900` | #7e2a0c |  |
| `color/orange/950` | `--hs-color-orange-950` | #441306 |  |
| `color/amber/50` | `--hs-color-amber-50` | #fffbeb |  |
| `color/amber/100` | `--hs-color-amber-100` | #fef3c6 |  |
| `color/amber/200` | `--hs-color-amber-200` | #fee685 |  |
| `color/amber/300` | `--hs-color-amber-300` | #ffd230 |  |
| `color/amber/400` | `--hs-color-amber-400` | #ffba00 |  |
| `color/amber/500` | `--hs-color-amber-500` | #fd9a00 |  |
| `color/amber/600` | `--hs-color-amber-600` | #e17100 |  |
| `color/amber/700` | `--hs-color-amber-700` | #bb4d00 |  |
| `color/amber/800` | `--hs-color-amber-800` | #973c00 |  |
| `color/amber/900` | `--hs-color-amber-900` | #7b3306 |  |
| `color/amber/950` | `--hs-color-amber-950` | #461901 |  |
| `color/yellow/50` | `--hs-color-yellow-50` | #fefce8 |  |
| `color/yellow/100` | `--hs-color-yellow-100` | #fef9c2 |  |
| `color/yellow/200` | `--hs-color-yellow-200` | #fff085 |  |
| `color/yellow/300` | `--hs-color-yellow-300` | #ffdf20 |  |
| `color/yellow/400` | `--hs-color-yellow-400` | #fcc800 |  |
| `color/yellow/500` | `--hs-color-yellow-500` | #efb100 |  |
| `color/yellow/600` | `--hs-color-yellow-600` | #d08700 |  |
| `color/yellow/700` | `--hs-color-yellow-700` | #a65f00 |  |
| `color/yellow/800` | `--hs-color-yellow-800` | #894b00 |  |
| `color/yellow/900` | `--hs-color-yellow-900` | #733e0a |  |
| `color/yellow/950` | `--hs-color-yellow-950` | #432004 |  |
| `color/lime/50` | `--hs-color-lime-50` | #f7fee7 |  |
| `color/lime/100` | `--hs-color-lime-100` | #ecfcca |  |
| `color/lime/200` | `--hs-color-lime-200` | #d8f999 |  |
| `color/lime/300` | `--hs-color-lime-300` | #bbf451 |  |
| `color/lime/400` | `--hs-color-lime-400` | #9ae600 |  |
| `color/lime/500` | `--hs-color-lime-500` | #7ccf00 |  |
| `color/lime/600` | `--hs-color-lime-600` | #5ea500 |  |
| `color/lime/700` | `--hs-color-lime-700` | #497d00 |  |
| `color/lime/800` | `--hs-color-lime-800` | #3d6300 |  |
| `color/lime/900` | `--hs-color-lime-900` | #35530e |  |
| `color/lime/950` | `--hs-color-lime-950` | #192e03 |  |
| `color/green/50` | `--hs-color-green-50` | #f0fdf4 |  |
| `color/green/100` | `--hs-color-green-100` | #dcfce7 |  |
| `color/green/200` | `--hs-color-green-200` | #b9f8cf |  |
| `color/green/300` | `--hs-color-green-300` | #7bf1a8 |  |
| `color/green/400` | `--hs-color-green-400` | #05df72 |  |
| `color/green/500` | `--hs-color-green-500` | #00c951 |  |
| `color/green/600` | `--hs-color-green-600` | #00a63e |  |
| `color/green/700` | `--hs-color-green-700` | #008236 |  |
| `color/green/800` | `--hs-color-green-800` | #016630 |  |
| `color/green/900` | `--hs-color-green-900` | #0d542b |  |
| `color/green/950` | `--hs-color-green-950` | #052e16 |  |
| `color/emerald/50` | `--hs-color-emerald-50` | #ecfdf5 |  |
| `color/emerald/100` | `--hs-color-emerald-100` | #d0fae5 |  |
| `color/emerald/200` | `--hs-color-emerald-200` | #a4f4cf |  |
| `color/emerald/300` | `--hs-color-emerald-300` | #5ee9b5 |  |
| `color/emerald/400` | `--hs-color-emerald-400` | #00d492 |  |
| `color/emerald/500` | `--hs-color-emerald-500` | #00bc7d |  |
| `color/emerald/600` | `--hs-color-emerald-600` | #009966 |  |
| `color/emerald/700` | `--hs-color-emerald-700` | #007a55 |  |
| `color/emerald/800` | `--hs-color-emerald-800` | #006045 |  |
| `color/emerald/900` | `--hs-color-emerald-900` | #004f3b |  |
| `color/emerald/950` | `--hs-color-emerald-950` | #022c22 |  |
| `color/teal/50` | `--hs-color-teal-50` | #f0fdfa |  |
| `color/teal/100` | `--hs-color-teal-100` | #cbfbf1 |  |
| `color/teal/200` | `--hs-color-teal-200` | #96f7e4 |  |
| `color/teal/300` | `--hs-color-teal-300` | #46ecd5 |  |
| `color/teal/400` | `--hs-color-teal-400` | #00d5be |  |
| `color/teal/500` | `--hs-color-teal-500` | #00bba7 |  |
| `color/teal/600` | `--hs-color-teal-600` | #009689 |  |
| `color/teal/700` | `--hs-color-teal-700` | #00786f |  |
| `color/teal/800` | `--hs-color-teal-800` | #005f5a |  |
| `color/teal/900` | `--hs-color-teal-900` | #0b4f4a |  |
| `color/teal/950` | `--hs-color-teal-950` | #022f2e |  |
| `color/cyan/50` | `--hs-color-cyan-50` | #ecfeff |  |
| `color/cyan/100` | `--hs-color-cyan-100` | #cefafe |  |
| `color/cyan/200` | `--hs-color-cyan-200` | #a2f4fd |  |
| `color/cyan/300` | `--hs-color-cyan-300` | #53eafd |  |
| `color/cyan/400` | `--hs-color-cyan-400` | #00d3f2 |  |
| `color/cyan/500` | `--hs-color-cyan-500` | #00b8db |  |
| `color/cyan/600` | `--hs-color-cyan-600` | #0092b8 |  |
| `color/cyan/700` | `--hs-color-cyan-700` | #007595 |  |
| `color/cyan/800` | `--hs-color-cyan-800` | #005f78 |  |
| `color/cyan/900` | `--hs-color-cyan-900` | #104e64 |  |
| `color/cyan/950` | `--hs-color-cyan-950` | #053345 |  |
| `color/sky/50` | `--hs-color-sky-50` | #f0f9ff |  |
| `color/sky/100` | `--hs-color-sky-100` | #dff2fe |  |
| `color/sky/200` | `--hs-color-sky-200` | #b8e6fe |  |
| `color/sky/300` | `--hs-color-sky-300` | #74d4ff |  |
| `color/sky/400` | `--hs-color-sky-400` | #00bcff |  |
| `color/sky/500` | `--hs-color-sky-500` | #00a6f4 |  |
| `color/sky/600` | `--hs-color-sky-600` | #0084d1 |  |
| `color/sky/700` | `--hs-color-sky-700` | #0069a8 |  |
| `color/sky/800` | `--hs-color-sky-800` | #00598a |  |
| `color/sky/900` | `--hs-color-sky-900` | #024a70 |  |
| `color/sky/950` | `--hs-color-sky-950` | #052f4a |  |
| `color/blue/50` | `--hs-color-blue-50` | #eff6ff |  |
| `color/blue/100` | `--hs-color-blue-100` | #dbeafe |  |
| `color/blue/200` | `--hs-color-blue-200` | #bedbff |  |
| `color/blue/300` | `--hs-color-blue-300` | #8ec5ff |  |
| `color/blue/400` | `--hs-color-blue-400` | #51a2ff |  |
| `color/blue/500` | `--hs-color-blue-500` | #2b7fff |  |
| `color/blue/600` | `--hs-color-blue-600` | #155dfc |  |
| `color/blue/700` | `--hs-color-blue-700` | #1447e6 |  |
| `color/blue/800` | `--hs-color-blue-800` | #193cb8 |  |
| `color/blue/900` | `--hs-color-blue-900` | #1c398e |  |
| `color/blue/950` | `--hs-color-blue-950` | #162456 |  |
| `color/indigo/50` | `--hs-color-indigo-50` | #eef2ff |  |
| `color/indigo/100` | `--hs-color-indigo-100` | #e0e7ff |  |
| `color/indigo/200` | `--hs-color-indigo-200` | #c6d2ff |  |
| `color/indigo/300` | `--hs-color-indigo-300` | #a3b3ff |  |
| `color/indigo/400` | `--hs-color-indigo-400` | #7c86ff |  |
| `color/indigo/500` | `--hs-color-indigo-500` | #615fff |  |
| `color/indigo/600` | `--hs-color-indigo-600` | #4f39f6 |  |
| `color/indigo/700` | `--hs-color-indigo-700` | #432dd7 |  |
| `color/indigo/800` | `--hs-color-indigo-800` | #372aac |  |
| `color/indigo/900` | `--hs-color-indigo-900` | #312c85 |  |
| `color/indigo/950` | `--hs-color-indigo-950` | #1e1a4d |  |
| `color/violet/50` | `--hs-color-violet-50` | #f5f3ff |  |
| `color/violet/100` | `--hs-color-violet-100` | #ede9fe |  |
| `color/violet/200` | `--hs-color-violet-200` | #ddd6ff |  |
| `color/violet/300` | `--hs-color-violet-300` | #c4b4ff |  |
| `color/violet/400` | `--hs-color-violet-400` | #a684ff |  |
| `color/violet/500` | `--hs-color-violet-500` | #8e51ff |  |
| `color/violet/600` | `--hs-color-violet-600` | #7f22fe |  |
| `color/violet/700` | `--hs-color-violet-700` | #7008e7 |  |
| `color/violet/800` | `--hs-color-violet-800` | #5d0ec0 |  |
| `color/violet/900` | `--hs-color-violet-900` | #4d179a |  |
| `color/violet/950` | `--hs-color-violet-950` | #2e1065 |  |
| `color/purple/50` | `--hs-color-purple-50` | #faf5ff |  |
| `color/purple/100` | `--hs-color-purple-100` | #f3e8ff |  |
| `color/purple/200` | `--hs-color-purple-200` | #e9d4ff |  |
| `color/purple/300` | `--hs-color-purple-300` | #dab2ff |  |
| `color/purple/400` | `--hs-color-purple-400` | #c27aff |  |
| `color/purple/500` | `--hs-color-purple-500` | #ad46ff |  |
| `color/purple/600` | `--hs-color-purple-600` | #9810fa |  |
| `color/purple/700` | `--hs-color-purple-700` | #8200db |  |
| `color/purple/800` | `--hs-color-purple-800` | #6e11b0 |  |
| `color/purple/900` | `--hs-color-purple-900` | #59168b |  |
| `color/purple/950` | `--hs-color-purple-950` | #3c0366 |  |
| `color/fuchsia/50` | `--hs-color-fuchsia-50` | #fdf4ff |  |
| `color/fuchsia/100` | `--hs-color-fuchsia-100` | #fae8ff |  |
| `color/fuchsia/200` | `--hs-color-fuchsia-200` | #f6cfff |  |
| `color/fuchsia/300` | `--hs-color-fuchsia-300` | #f4a8ff |  |
| `color/fuchsia/400` | `--hs-color-fuchsia-400` | #ed6bff |  |
| `color/fuchsia/500` | `--hs-color-fuchsia-500` | #e12afb |  |
| `color/fuchsia/600` | `--hs-color-fuchsia-600` | #c800de |  |
| `color/fuchsia/700` | `--hs-color-fuchsia-700` | #a800b7 |  |
| `color/fuchsia/800` | `--hs-color-fuchsia-800` | #8a0194 |  |
| `color/fuchsia/900` | `--hs-color-fuchsia-900` | #721378 |  |
| `color/fuchsia/950` | `--hs-color-fuchsia-950` | #4b004f |  |
| `color/pink/50` | `--hs-color-pink-50` | #fdf2f8 |  |
| `color/pink/100` | `--hs-color-pink-100` | #fce7f3 |  |
| `color/pink/200` | `--hs-color-pink-200` | #fccee8 |  |
| `color/pink/300` | `--hs-color-pink-300` | #fda5d5 |  |
| `color/pink/400` | `--hs-color-pink-400` | #fb64b6 |  |
| `color/pink/500` | `--hs-color-pink-500` | #f6339a |  |
| `color/pink/600` | `--hs-color-pink-600` | #e60076 |  |
| `color/pink/700` | `--hs-color-pink-700` | #c6005c |  |
| `color/pink/800` | `--hs-color-pink-800` | #a3004c |  |
| `color/pink/900` | `--hs-color-pink-900` | #861043 |  |
| `color/pink/950` | `--hs-color-pink-950` | #510424 |  |
| `color/rose/50` | `--hs-color-rose-50` | #fff1f2 |  |
| `color/rose/100` | `--hs-color-rose-100` | #ffe4e6 |  |
| `color/rose/200` | `--hs-color-rose-200` | #ffccd3 |  |
| `color/rose/300` | `--hs-color-rose-300` | #ffa1ad |  |
| `color/rose/400` | `--hs-color-rose-400` | #ff637e |  |
| `color/rose/500` | `--hs-color-rose-500` | #ff2056 |  |
| `color/rose/600` | `--hs-color-rose-600` | #ec003f |  |
| `color/rose/700` | `--hs-color-rose-700` | #c70036 |  |
| `color/rose/800` | `--hs-color-rose-800` | #a50036 |  |
| `color/rose/900` | `--hs-color-rose-900` | #660628 |  |
| `color/rose/950` | `--hs-color-rose-950` | #4d0218 |  |

## Primitivos · opacidad (19)

| Token | Variable | Valor | Otro modo |
|---|---|---|---|
| `opacity/10` | `--hs-opacity-10` | 10% |  |
| `opacity/15` | `--hs-opacity-15` | 15% |  |
| `opacity/20` | `--hs-opacity-20` | 20% |  |
| `opacity/25` | `--hs-opacity-25` | 25% |  |
| `opacity/30` | `--hs-opacity-30` | 30% |  |
| `opacity/35` | `--hs-opacity-35` | 35% |  |
| `opacity/40` | `--hs-opacity-40` | 40% |  |
| `opacity/45` | `--hs-opacity-45` | 45% |  |
| `opacity/50` | `--hs-opacity-50` | 50% |  |
| `opacity/55` | `--hs-opacity-55` | 55% |  |
| `opacity/60` | `--hs-opacity-60` | 60% |  |
| `opacity/65` | `--hs-opacity-65` | 65% |  |
| `opacity/70` | `--hs-opacity-70` | 70% |  |
| `opacity/75` | `--hs-opacity-75` | 75% |  |
| `opacity/80` | `--hs-opacity-80` | 80% |  |
| `opacity/85` | `--hs-opacity-85` | 85% |  |
| `opacity/90` | `--hs-opacity-90` | 90% |  |
| `opacity/95` | `--hs-opacity-95` | 95% |  |
| `opacity/05` | `--hs-opacity-05` | 5% |  |

## Primitivos · escala (188)

| Token | Variable | Valor | Otro modo |
|---|---|---|---|
| `scale/0` | `--hs-scale-0` | 1px |  |
| `scale/25` | `--hs-scale-25` | 2px |  |
| `scale/50` | `--hs-scale-50` | 4px |  |
| `scale/100` | `--hs-scale-100` | 8px |  |
| `scale/150` | `--hs-scale-150` | 12px |  |
| `scale/200` | `--hs-scale-200` | 16px |  |
| `scale/250` | `--hs-scale-250` | 20px |  |
| `scale/300` | `--hs-scale-300` | 24px |  |
| `scale/400` | `--hs-scale-400` | 32px |  |
| `scale/450` | `--hs-scale-450` | 36px |  |
| `scale/500` | `--hs-scale-500` | 40px |  |
| `scale/550` | `--hs-scale-550` | 44px |  |
| `scale/600` | `--hs-scale-600` | 48px |  |
| `scale/700` | `--hs-scale-700` | 56px |  |
| `scale/800` | `--hs-scale-800` | 64px |  |
| `scale/900` | `--hs-scale-900` | 72px |  |
| `scale/1000` | `--hs-scale-1000` | 80px |  |
| `scale/1100` | `--hs-scale-1100` | 88px |  |
| `scale/1200` | `--hs-scale-1200` | 96px |  |
| `scale/1300` | `--hs-scale-1300` | 104px |  |
| `scale/1400` | `--hs-scale-1400` | 112px |  |
| `scale/1500` | `--hs-scale-1500` | 120px |  |
| `scale/1600` | `--hs-scale-1600` | 128px |  |
| `scale/1700` | `--hs-scale-1700` | 136px |  |
| `scale/1800` | `--hs-scale-1800` | 144px |  |
| `scale/1900` | `--hs-scale-1900` | 152px |  |
| `scale/2000` | `--hs-scale-2000` | 160px |  |
| `scale/2100` | `--hs-scale-2100` | 168px |  |
| `scale/2200` | `--hs-scale-2200` | 176px |  |
| `scale/2300` | `--hs-scale-2300` | 184px |  |
| `scale/2400` | `--hs-scale-2400` | 192px |  |
| `scale/2500` | `--hs-scale-2500` | 200px |  |
| `scale/2600` | `--hs-scale-2600` | 208px |  |
| `scale/2700` | `--hs-scale-2700` | 216px |  |
| `scale/2800` | `--hs-scale-2800` | 224px |  |
| `scale/2900` | `--hs-scale-2900` | 232px |  |
| `scale/3000` | `--hs-scale-3000` | 240px |  |
| `scale/3100` | `--hs-scale-3100` | 248px |  |
| `scale/3200` | `--hs-scale-3200` | 256px |  |
| `scale/3300` | `--hs-scale-3300` | 264px |  |
| `scale/3400` | `--hs-scale-3400` | 272px |  |
| `scale/3500` | `--hs-scale-3500` | 280px |  |
| `scale/3600` | `--hs-scale-3600` | 288px |  |
| `scale/3700` | `--hs-scale-3700` | 296px |  |
| `scale/3800` | `--hs-scale-3800` | 304px |  |
| `scale/3900` | `--hs-scale-3900` | 312px |  |
| `scale/4000` | `--hs-scale-4000` | 320px |  |
| `scale/4100` | `--hs-scale-4100` | 328px |  |
| `scale/4200` | `--hs-scale-4200` | 336px |  |
| `scale/4300` | `--hs-scale-4300` | 344px |  |
| `scale/4400` | `--hs-scale-4400` | 352px |  |
| `scale/4500` | `--hs-scale-4500` | 360px |  |
| `scale/4600` | `--hs-scale-4600` | 368px |  |
| `scale/4700` | `--hs-scale-4700` | 376px |  |
| `scale/4800` | `--hs-scale-4800` | 384px |  |
| `scale/4900` | `--hs-scale-4900` | 392px |  |
| `scale/5000` | `--hs-scale-5000` | 400px |  |
| `scale/5100` | `--hs-scale-5100` | 408px |  |
| `scale/5200` | `--hs-scale-5200` | 416px |  |
| `scale/5300` | `--hs-scale-5300` | 424px |  |
| `scale/5400` | `--hs-scale-5400` | 432px |  |
| `scale/5500` | `--hs-scale-5500` | 440px |  |
| `scale/5600` | `--hs-scale-5600` | 448px |  |
| `scale/5700` | `--hs-scale-5700` | 456px |  |
| `scale/5800` | `--hs-scale-5800` | 464px |  |
| `scale/5900` | `--hs-scale-5900` | 472px |  |
| `scale/6000` | `--hs-scale-6000` | 480px |  |
| `scale/6100` | `--hs-scale-6100` | 488px |  |
| `scale/6200` | `--hs-scale-6200` | 496px |  |
| `scale/6300` | `--hs-scale-6300` | 504px |  |
| `scale/6400` | `--hs-scale-6400` | 512px |  |
| `scale/6500` | `--hs-scale-6500` | 520px |  |
| `scale/6600` | `--hs-scale-6600` | 528px |  |
| `scale/6700` | `--hs-scale-6700` | 536px |  |
| `scale/6800` | `--hs-scale-6800` | 544px |  |
| `scale/6900` | `--hs-scale-6900` | 552px |  |
| `scale/7000` | `--hs-scale-7000` | 560px |  |
| `scale/7100` | `--hs-scale-7100` | 568px |  |
| `scale/7200` | `--hs-scale-7200` | 576px |  |
| `scale/7300` | `--hs-scale-7300` | 584px |  |
| `scale/7400` | `--hs-scale-7400` | 592px |  |
| `scale/7500` | `--hs-scale-7500` | 600px |  |
| `scale/7600` | `--hs-scale-7600` | 608px |  |
| `scale/7700` | `--hs-scale-7700` | 616px |  |
| `scale/7800` | `--hs-scale-7800` | 624px |  |
| `scale/7900` | `--hs-scale-7900` | 632px |  |
| `scale/8000` | `--hs-scale-8000` | 640px |  |
| `scale/8100` | `--hs-scale-8100` | 648px |  |
| `scale/8200` | `--hs-scale-8200` | 656px |  |
| `scale/8300` | `--hs-scale-8300` | 664px |  |
| `scale/8400` | `--hs-scale-8400` | 672px |  |
| `scale/8500` | `--hs-scale-8500` | 680px |  |
| `scale/8600` | `--hs-scale-8600` | 688px |  |
| `scale/8700` | `--hs-scale-8700` | 696px |  |
| `scale/8800` | `--hs-scale-8800` | 704px |  |
| `scale/8900` | `--hs-scale-8900` | 712px |  |
| `scale/9000` | `--hs-scale-9000` | 720px |  |
| `scale/9100` | `--hs-scale-9100` | 728px |  |
| `scale/9200` | `--hs-scale-9200` | 736px |  |
| `scale/9300` | `--hs-scale-9300` | 744px |  |
| `scale/9400` | `--hs-scale-9400` | 752px |  |
| `scale/9500` | `--hs-scale-9500` | 760px |  |
| `scale/9600` | `--hs-scale-9600` | 768px |  |
| `scale/9700` | `--hs-scale-9700` | 776px |  |
| `scale/9800` | `--hs-scale-9800` | 784px |  |
| `scale/9900` | `--hs-scale-9900` | 792px |  |
| `scale/10000` | `--hs-scale-10000` | 800px |  |
| `scale/10100` | `--hs-scale-10100` | 808px |  |
| `scale/10200` | `--hs-scale-10200` | 816px |  |
| `scale/10300` | `--hs-scale-10300` | 824px |  |
| `scale/10400` | `--hs-scale-10400` | 832px |  |
| `scale/10500` | `--hs-scale-10500` | 840px |  |
| `scale/10600` | `--hs-scale-10600` | 848px |  |
| `scale/10700` | `--hs-scale-10700` | 856px |  |
| `scale/10800` | `--hs-scale-10800` | 864px |  |
| `scale/10900` | `--hs-scale-10900` | 872px |  |
| `scale/11000` | `--hs-scale-11000` | 880px |  |
| `scale/11100` | `--hs-scale-11100` | 888px |  |
| `scale/11200` | `--hs-scale-11200` | 896px |  |
| `scale/11300` | `--hs-scale-11300` | 904px |  |
| `scale/11400` | `--hs-scale-11400` | 912px |  |
| `scale/11500` | `--hs-scale-11500` | 920px |  |
| `scale/11600` | `--hs-scale-11600` | 928px |  |
| `scale/11700` | `--hs-scale-11700` | 936px |  |
| `scale/11800` | `--hs-scale-11800` | 944px |  |
| `scale/11900` | `--hs-scale-11900` | 952px |  |
| `scale/12000` | `--hs-scale-12000` | 960px |  |
| `scale/12100` | `--hs-scale-12100` | 968px |  |
| `scale/12200` | `--hs-scale-12200` | 976px |  |
| `scale/12300` | `--hs-scale-12300` | 984px |  |
| `scale/12400` | `--hs-scale-12400` | 992px |  |
| `scale/12500` | `--hs-scale-12500` | 1000px |  |
| `scale/12600` | `--hs-scale-12600` | 1008px |  |
| `scale/12700` | `--hs-scale-12700` | 1016px |  |
| `scale/12800` | `--hs-scale-12800` | 1024px |  |
| `scale/12900` | `--hs-scale-12900` | 1032px |  |
| `scale/13000` | `--hs-scale-13000` | 1040px |  |
| `scale/13100` | `--hs-scale-13100` | 1048px |  |
| `scale/13200` | `--hs-scale-13200` | 1056px |  |
| `scale/13300` | `--hs-scale-13300` | 1064px |  |
| `scale/13400` | `--hs-scale-13400` | 1072px |  |
| `scale/13500` | `--hs-scale-13500` | 1080px |  |
| `scale/13600` | `--hs-scale-13600` | 1088px |  |
| `scale/13700` | `--hs-scale-13700` | 1096px |  |
| `scale/13800` | `--hs-scale-13800` | 1104px |  |
| `scale/13900` | `--hs-scale-13900` | 1112px |  |
| `scale/14000` | `--hs-scale-14000` | 1120px |  |
| `scale/14100` | `--hs-scale-14100` | 1128px |  |
| `scale/14200` | `--hs-scale-14200` | 1136px |  |
| `scale/14300` | `--hs-scale-14300` | 1144px |  |
| `scale/14400` | `--hs-scale-14400` | 1152px |  |
| `scale/14500` | `--hs-scale-14500` | 1160px |  |
| `scale/14600` | `--hs-scale-14600` | 1168px |  |
| `scale/14700` | `--hs-scale-14700` | 1176px |  |
| `scale/14800` | `--hs-scale-14800` | 1184px |  |
| `scale/14900` | `--hs-scale-14900` | 1192px |  |
| `scale/15000` | `--hs-scale-15000` | 1200px |  |
| `scale/15100` | `--hs-scale-15100` | 1208px |  |
| `scale/15200` | `--hs-scale-15200` | 1216px |  |
| `scale/15300` | `--hs-scale-15300` | 1224px |  |
| `scale/15400` | `--hs-scale-15400` | 1232px |  |
| `scale/15500` | `--hs-scale-15500` | 1240px |  |
| `scale/15600` | `--hs-scale-15600` | 1248px |  |
| `scale/15700` | `--hs-scale-15700` | 1256px |  |
| `scale/15800` | `--hs-scale-15800` | 1264px |  |
| `scale/15900` | `--hs-scale-15900` | 1272px |  |
| `scale/16000` | `--hs-scale-16000` | 1280px |  |
| `scale/16100` | `--hs-scale-16100` | 1288px |  |
| `scale/16200` | `--hs-scale-16200` | 1296px |  |
| `scale/16300` | `--hs-scale-16300` | 1304px |  |
| `scale/16400` | `--hs-scale-16400` | 1312px |  |
| `scale/16500` | `--hs-scale-16500` | 1320px |  |
| `scale/16600` | `--hs-scale-16600` | 1328px |  |
| `scale/16700` | `--hs-scale-16700` | 1336px |  |
| `scale/16800` | `--hs-scale-16800` | 1344px |  |
| `scale/16900` | `--hs-scale-16900` | 1352px |  |
| `scale/17000` | `--hs-scale-17000` | 1360px |  |
| `scale/17100` | `--hs-scale-17100` | 1368px |  |
| `scale/17200` | `--hs-scale-17200` | 1376px |  |
| `scale/17300` | `--hs-scale-17300` | 1384px |  |
| `scale/17400` | `--hs-scale-17400` | 1392px |  |
| `scale/17500` | `--hs-scale-17500` | 1400px |  |
| `scale/17600` | `--hs-scale-17600` | 1408px |  |
| `scale/17700` | `--hs-scale-17700` | 1416px |  |
| `scale/17800` | `--hs-scale-17800` | 1424px |  |
| `scale/17900` | `--hs-scale-17900` | 1432px |  |
| `scale/18000` | `--hs-scale-18000` | 1440px |  |
| `scale/full` | `--hs-scale-full` | 9999px |  |

## Primitivos · tipografía (28)

| Token | Variable | Valor | Otro modo |
|---|---|---|---|
| `typography/family` | `--hs-font-family` | Manrope |  |
| `typography/weight/regular` | `--hs-font-weight-regular` | 400 | Mobile: 450 |
| `typography/weight/medium` | `--hs-font-weight-medium` | 500 | Mobile: 550 |
| `typography/weight/semibold` | `--hs-font-weight-semibold` | 600 | Mobile: 650 |
| `typography/weight/bold` | `--hs-font-weight-bold` | 700 | Mobile: 750 |
| `typography/weight/extrabold` | `--hs-font-weight-extrabold` | 800 |  |
| `typography/size/xsm` | `--hs-font-size-xsm` | 12px |  |
| `typography/size/sm` | `--hs-font-size-sm` | 14px |  |
| `typography/size/md` | `--hs-font-size-md` | 16px |  |
| `typography/size/lg` | `--hs-font-size-lg` | 20px |  |
| `typography/size/xlg` | `--hs-font-size-xlg` | 24px |  |
| `typography/size/2xlg` | `--hs-font-size-2xlg` | 28px |  |
| `typography/size/3xlg` | `--hs-font-size-3xlg` | 32px |  |
| `typography/size/4xlg` | `--hs-font-size-4xlg` | 40px |  |
| `typography/size/5xlg` | `--hs-font-size-5xlg` | 48px |  |
| `typography/line-height/xsm` | `--hs-line-height-xsm` | 16px | Mobile: 14px |
| `typography/line-height/sm` | `--hs-line-height-sm` | 20px |  |
| `typography/line-height/md` | `--hs-line-height-md` | 24px | Mobile: 22px |
| `typography/line-height/lg` | `--hs-line-height-lg` | 28px | Mobile: 24px |
| `typography/line-height/xlg` | `--hs-line-height-xlg` | 32px | Mobile: 28px |
| `typography/line-height/2xlg` | `--hs-line-height-2xlg` | 40px | Mobile: 32px |
| `typography/line-height/3xlg` | `--hs-line-height-3xlg` | 48px | Mobile: 40px |
| `typography/line-height/4xlg` | `--hs-line-height-4xlg` | 56px | Mobile: 48px |
| `typography/line-height/5xlg` | `--hs-line-height-5xlg` | 64px | Mobile: 56px |
| `typography/paragraph-spacing/1` | `--hs-paragraph-spacing-1` | `scale/150` (12px) | Mobile: `scale/200` (16px) |
| `typography/paragraph-spacing/2` | `--hs-paragraph-spacing-2` | `scale/200` (16px) |  |
| `typography/paragraph-spacing/3` | `--hs-paragraph-spacing-3` | `scale/250` (20px) | Mobile: `scale/200` (16px) |
| `typography/paragraph-spacing/4` | `--hs-paragraph-spacing-4` | `scale/300` (24px) | Mobile: `scale/200` (16px) |

## Primitivos · piezas de sombra (16)

| Token | Variable | Valor | Otro modo |
|---|---|---|---|
| `effects/shadow/blur/2` | `--hs-shadow-blur-2` | 2px |  |
| `effects/shadow/blur/8` | `--hs-shadow-blur-8` | 8px |  |
| `effects/shadow/blur/16` | `--hs-shadow-blur-16` | 16px |  |
| `effects/shadow/blur/32` | `--hs-shadow-blur-32` | 32px |  |
| `effects/shadow/blur/48` | `--hs-shadow-blur-48` | 48px |  |
| `effects/shadow/spread/2` | `--hs-shadow-spread-2` | 2px |  |
| `effects/shadow/spread/-2` | `--hs-shadow-spread--2` | -2px |  |
| `effects/shadow/spread/-4` | `--hs-shadow-spread--4` | -4px |  |
| `effects/shadow/spread/-8` | `--hs-shadow-spread--8` | -8px |  |
| `effects/shadow/offset/2` | `--hs-shadow-offset-2` | 2px |  |
| `effects/shadow/offset/4` | `--hs-shadow-offset-4` | 4px |  |
| `effects/shadow/offset/8` | `--hs-shadow-offset-8` | 8px |  |
| `effects/shadow/offset/12` | `--hs-shadow-offset-12` | 12px |  |
| `effects/shadow/offset/24` | `--hs-shadow-offset-24` | 24px |  |
| `effects/shadow/offset/-4` | `--hs-shadow-offset--4` | -4px |  |
| `effects/shadow/offset/-16` | `--hs-shadow-offset--16` | -16px |  |

## Semánticos · fondo (bg) (42)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `bg/page` | `--bg-page` (color) | `--background-color-page` | `bg-page` | `neutral/50` (#f9f9fa) | Dark: `neutral/850` (#162030) |
| `bg/surface-1` | `--bg-surface-1` (color) | `--background-color-surface-1` | `bg-surface-1` | `neutral/75` (#f4f5f7) | Dark: `neutral/800` (#1e2939) |
| `bg/raised` | `--bg-raised` (color) | `--background-color-raised` | `bg-raised` | `neutral/75` (#f4f5f7) | Dark: `neutral/900` (#101828) |
| `bg/surface-2` | `--bg-surface-2` (color) | `--background-color-surface-2` | `bg-surface-2` | `neutral/100` (#eff0f2) | Dark: `neutral/750` (#2a3547) |
| `bg/disabled` | `--bg-disabled` (color) | `--background-color-disabled` | `bg-disabled` | `neutral/200` (#e5e7eb) | Dark: `neutral/700` (#364153) |
| `bg/accent/primary` | `--bg-accent-primary` (color) | `--background-color-accent-primary` | `bg-accent-primary` | `primary/200` (#d3dce5) | Dark: `primary/800` (#132f49) |
| `bg/accent/green` | `--bg-accent-green` (color) | `--background-color-accent-green` | `bg-accent-green` | `emerald/100` (#d0fae5) | Dark: `emerald/900` (#004f3b) |
| `bg/accent/orange` | `--bg-accent-orange` (color) | `--background-color-accent-orange` | `bg-accent-orange` | `orange/100` (#ffedd4) | Dark: `orange/900` (#7e2a0c) |
| `bg/accent/gray` | `--bg-accent-gray` (color) | `--background-color-accent-gray` | `bg-accent-gray` | `neutral/200` (#e5e7eb) | Dark: `neutral/700` (#364153) |
| `bg/accent/red` | `--bg-accent-red` (color) | `--background-color-accent-red` | `bg-accent-red` | `rose/100` (#ffe4e6) | Dark: `rose/900` (#660628) |
| `bg/accent/purple` | `--bg-accent-purple` (color) | `--background-color-accent-purple` | `bg-accent-purple` | `indigo/100` (#e0e7ff) | Dark: `indigo/900` (#312c85) |
| `bg/accent/light-blue` | `--bg-accent-light-blue` (color) | `--background-color-accent-light-blue` | `bg-accent-light-blue` | `sky/100` (#dff2fe) | Dark: `sky/900` (#024a70) |
| `bg/accent/yellow` | `--bg-accent-yellow` (color) | `--background-color-accent-yellow` | `bg-accent-yellow` | `yellow/100` (#fef9c2) | Dark: `yellow/900` (#733e0a) |
| `bg/accent/primary-solid` | `--bg-accent-primary-solid` (color) | `--background-color-accent-primary-solid` | `bg-accent-primary-solid` | `primary/500` (#4c7194) |  |
| `bg/accent/green-solid` | `--bg-accent-green-solid` (color) | `--background-color-accent-green-solid` | `bg-accent-green-solid` | `emerald/600` (#009966) | Dark: `emerald/400` (#00d492) |
| `bg/accent/orange-solid` | `--bg-accent-orange-solid` (color) | `--background-color-accent-orange-solid` | `bg-accent-orange-solid` | `orange/700` (#ca3500) | Dark: `orange/300` (#ffb86a) |
| `bg/accent/gray-solid` | `--bg-accent-gray-solid` (color) | `--background-color-accent-gray-solid` | `bg-accent-gray-solid` | `neutral/600` (#4a5565) | Dark: `neutral/400` (#99a1af) |
| `bg/accent/red-solid` | `--bg-accent-red-solid` (color) | `--background-color-accent-red-solid` | `bg-accent-red-solid` | `rose/700` (#c70036) | Dark: `rose/300` (#ffa1ad) |
| `bg/accent/purple-solid` | `--bg-accent-purple-solid` (color) | `--background-color-accent-purple-solid` | `bg-accent-purple-solid` | `indigo/700` (#432dd7) | Dark: `indigo/300` (#a3b3ff) |
| `bg/accent/light-blue-solid` | `--bg-accent-light-blue-solid` (color) | `--background-color-accent-light-blue-solid` | `bg-accent-light-blue-solid` | `sky/700` (#0069a8) | Dark: `sky/300` (#74d4ff) |
| `bg/accent/yellow-solid` | `--bg-accent-yellow-solid` (color) | `--background-color-accent-yellow-solid` | `bg-accent-yellow-solid` | `yellow/800` (#894b00) | Dark: `yellow/200` (#fff085) |
| `bg/accent/green-alpha` | `--bg-accent-green-alpha` (color) | `--background-color-accent-green-alpha` | `bg-accent-green-alpha` | #00996633 | Dark: #00d49233 |
| `bg/accent/gray-alpha` | `--bg-accent-gray-alpha` (color) | `--background-color-accent-gray-alpha` | `bg-accent-gray-alpha` | #4a556533 | Dark: #99a1af33 |
| `bg/feedback/success` | `--bg-feedback-success` (color) | `--background-color-feedback-success` | `bg-feedback-success` | `emerald/100` (#d0fae5) | Dark: `emerald/900` (#004f3b) |
| `bg/feedback/warning` | `--bg-feedback-warning` (color) | `--background-color-feedback-warning` | `bg-feedback-warning` | `amber/100` (#fef3c6) | Dark: `amber/900` (#7b3306) |
| `bg/feedback/error` | `--bg-feedback-error` (color) | `--background-color-feedback-error` | `bg-feedback-error` | `rose/100` (#ffe4e6) | Dark: `rose/900` (#660628) |
| `bg/feedback/info` | `--bg-feedback-info` (color) | `--background-color-feedback-info` | `bg-feedback-info` | `blue/100` (#dbeafe) | Dark: `blue/900` (#1c398e) |
| `bg/feedback/success-solid` | `--bg-feedback-success-solid` (color) | `--background-color-feedback-success-solid` | `bg-feedback-success-solid` | `emerald/600` (#009966) |  |
| `bg/feedback/error-solid` | `--bg-feedback-error-solid` (color) | `--background-color-feedback-error-solid` | `bg-feedback-error-solid` | `rose/600` (#ec003f) |  |
| `bg/feedback/warning-solid` | `--bg-feedback-warning-solid` (color) | `--background-color-feedback-warning-solid` | `bg-feedback-warning-solid` | `amber/600` (#e17100) |  |
| `bg/feedback/info-solid` | `--bg-feedback-info-solid` (color) | `--background-color-feedback-info-solid` | `bg-feedback-info-solid` | `blue/600` (#155dfc) |  |
| `bg/action/base-solid` | `--bg-action-base-solid` (color) | `--background-color-action-base-solid` | `bg-action-base-solid` | `primary/600` (#1f4e79) |  |
| `bg/action/base-solid-event` | `--bg-action-base-solid-event` (color) | `--background-color-action-base-solid-event` | `bg-action-base-solid-event` | `primary/700` (#193e61) |  |
| `bg/action/primary-small-event` | `--bg-action-primary-small-event` (color) | `--background-color-action-primary-small-event` | `bg-action-primary-small-event` | `primary/200` (#d3dce5) | Dark: `primary/700` (#193e61) |
| `bg/action/secondary-event` | `--bg-action-secondary-event` (color) | `--background-color-action-secondary-event` | `bg-action-secondary-event` | `neutral/100` (#eff0f2) | Dark: `neutral/800` (#1e2939) |
| `bg/action/destructive` | `--bg-action-destructive` (color) | `--background-color-action-destructive` | `bg-action-destructive` | `rose/100` (#ffe4e6) | Dark: `rose/950` (#4d0218) |
| `bg/action/destructive-event` | `--bg-action-destructive-event` (color) | `--background-color-action-destructive-event` | `bg-action-destructive-event` | `rose/200` (#ffccd3) | Dark: `rose/900` (#660628) |
| `bg/action/secondary-small` | `--bg-action-secondary-small` (color) | `--background-color-action-secondary-small` | `bg-action-secondary-small` | `neutral/200` (#e5e7eb) | Dark: `neutral/800` (#1e2939) |
| `bg/action/secondary-small-event` | `--bg-action-secondary-small-event` (color) | `--background-color-action-secondary-small-event` | `bg-action-secondary-small-event` | `neutral/300` (#d1d5dc) | Dark: `neutral/700` (#364153) |
| `bg/action/primary-event` | `--bg-action-primary-event` (color) | `--background-color-action-primary-event` | `bg-action-primary-event` | `primary/100` (#e8edf1) | Dark: `primary/800` (#132f49) |
| `bg/overlay` | `--bg-overlay` (color) | `--background-color-overlay` | `bg-overlay` | #1018284d | Dark: #080c1499 |
| `bg/page-2` | `--bg-page-2` (color) | `--background-color-page-2` | `bg-page-2` | `neutral/75` (#f4f5f7) | Dark: `neutral/900` (#101828) |

## Semánticos · texto e iconos (text) (41)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `text/heading` | `--text-heading` (color) | `--text-color-heading` | `text-heading` | `neutral/900` (#101828) | Dark: `neutral/50` (#f9f9fa) |
| `text/default` | `--text-default` (color) | `--text-color-default` | `text-default` | `neutral/800` (#1e2939) | Dark: `neutral/100` (#eff0f2) |
| `text/secondary` | `--text-secondary` (color) | `--text-color-secondary` | `text-secondary` | `neutral/700` (#364153) | Dark: `neutral/300` (#d1d5dc) |
| `text/caption-1` | `--text-caption-1` (color) | `--text-color-caption-1` | `text-caption-1` | `neutral/600` (#4a5565) | Dark: `neutral/400` (#99a1af) |
| `text/placeholder` | `--text-placeholder` (color) | `--text-color-placeholder` | `text-placeholder` | `neutral/400` (#99a1af) | Dark: `neutral/600` (#4a5565) |
| `text/action/on-disabled` | `--text-action-on-disabled` (color) | `--text-color-action-on-disabled` | `text-action-on-disabled` | `neutral/500` (#6a7282) |  |
| `text/action/on-base` | `--text-action-on-base` (color) | `--text-color-action-on-base` | `text-action-on-base` | `primary/50` (#fafbfc) |  |
| `text/action/base` | `--text-action-base` (color) | `--text-color-action-base` | `text-action-base` | `neutral/800` (#1e2939) | Dark: `neutral/200` (#e5e7eb) |
| `text/action/primary-event` | `--text-action-primary-event` (color) | `--text-color-action-primary-event` | `text-action-primary-event` | `primary/600` (#1f4e79) | Dark: `primary/200` (#d3dce5) |
| `text/action/link` | `--text-action-link` (color) | `--text-color-action-link` | `text-action-link` | `blue/600` (#155dfc) | Dark: `blue/400` (#51a2ff) |
| `text/action/destructive` | `--text-action-destructive` (color) | `--text-color-action-destructive` | `text-action-destructive` | `rose/700` (#c70036) | Dark: `rose/400` (#ff637e) |
| `text/action/primary` | `--text-action-primary` (color) | `--text-color-action-primary` | `text-action-primary` | `neutral/500` (#6a7282) | Dark: `neutral/400` (#99a1af) |
| `text/action/disabled` | `--text-action-disabled` (color) | `--text-color-action-disabled` | `text-action-disabled` | `neutral/400` (#99a1af) | Dark: `neutral/600` (#4a5565) |
| `text/feedback/error` | `--text-feedback-error` (color) | `--text-color-feedback-error` | `text-feedback-error` | `rose/700` (#c70036) |  |
| `text/feedback/on-error` | `--text-feedback-on-error` (color) | `--text-color-feedback-on-error` | `text-feedback-on-error` | `rose/50` (#fff1f2) |  |
| `text/feedback/on-success` | `--text-feedback-on-success` (color) | `--text-color-feedback-on-success` | `text-feedback-on-success` | `emerald/50` (#ecfdf5) |  |
| `text/feedback/on-warning` | `--text-feedback-on-warning` (color) | `--text-color-feedback-on-warning` | `text-feedback-on-warning` | `amber/50` (#fffbeb) |  |
| `text/feedback/on-info` | `--text-feedback-on-info` (color) | `--text-color-feedback-on-info` | `text-feedback-on-info` | `blue/50` (#eff6ff) |  |
| `text/feedback/success` | `--text-feedback-success` (color) | `--text-color-feedback-success` | `text-feedback-success` | `emerald/600` (#009966) |  |
| `text/feedback/warning` | `--text-feedback-warning` (color) | `--text-color-feedback-warning` | `text-feedback-warning` | `amber/600` (#e17100) |  |
| `text/feedback/info` | `--text-feedback-info` (color) | `--text-color-feedback-info` | `text-feedback-info` | `blue/600` (#155dfc) |  |
| `text/accent/primary` | `--text-accent-primary` (color) | `--text-color-accent-primary` | `text-accent-primary` | `primary/600` (#1f4e79) | Dark: `primary/400` (#7995af) |
| `text/accent/green` | `--text-accent-green` (color) | `--text-color-accent-green` | `text-accent-green` | `emerald/700` (#007a55) | Dark: `emerald/300` (#5ee9b5) |
| `text/accent/orange` | `--text-accent-orange` (color) | `--text-color-accent-orange` | `text-accent-orange` | `orange/700` (#ca3500) | Dark: `orange/300` (#ffb86a) |
| `text/accent/gray` | `--text-accent-gray` (color) | `--text-color-accent-gray` | `text-accent-gray` | `neutral/600` (#4a5565) | Dark: `neutral/300` (#d1d5dc) |
| `text/accent/red` | `--text-accent-red` (color) | `--text-color-accent-red` | `text-accent-red` | `rose/700` (#c70036) | Dark: `rose/200` (#ffccd3) |
| `text/accent/purple` | `--text-accent-purple` (color) | `--text-color-accent-purple` | `text-accent-purple` | `indigo/700` (#432dd7) | Dark: `indigo/300` (#a3b3ff) |
| `text/accent/light-blue` | `--text-accent-light-blue` (color) | `--text-color-accent-light-blue` | `text-accent-light-blue` | `sky/700` (#0069a8) | Dark: `sky/300` (#74d4ff) |
| `text/accent/yellow` | `--text-accent-yellow` (color) | `--text-color-accent-yellow` | `text-accent-yellow` | `yellow/800` (#894b00) | Dark: `yellow/200` (#fff085) |
| `text/accent/on-primary` | `--text-accent-on-primary` (color) | `--text-color-accent-on-primary` | `text-accent-on-primary` | `primary/50` (#fafbfc) | Dark: `primary/900` (#0c1f30) |
| `text/accent/on-green` | `--text-accent-on-green` (color) | `--text-color-accent-on-green` | `text-accent-on-green` | `emerald/50` (#ecfdf5) | Dark: `emerald/900` (#004f3b) |
| `text/accent/on-orange` | `--text-accent-on-orange` (color) | `--text-color-accent-on-orange` | `text-accent-on-orange` | `orange/50` (#fff7ed) | Dark: `orange/900` (#7e2a0c) |
| `text/accent/on-gray` | `--text-accent-on-gray` (color) | `--text-color-accent-on-gray` | `text-accent-on-gray` | `neutral/100` (#eff0f2) | Dark: `neutral/900` (#101828) |
| `text/accent/on-red` | `--text-accent-on-red` (color) | `--text-color-accent-on-red` | `text-accent-on-red` | `rose/50` (#fff1f2) | Dark: `rose/900` (#660628) |
| `text/accent/on-purple` | `--text-accent-on-purple` (color) | `--text-color-accent-on-purple` | `text-accent-on-purple` | `indigo/50` (#eef2ff) | Dark: `indigo/900` (#312c85) |
| `text/accent/on-light-blue` | `--text-accent-on-light-blue` (color) | `--text-color-accent-on-light-blue` | `text-accent-on-light-blue` | `sky/50` (#f0f9ff) | Dark: `sky/900` (#024a70) |
| `text/accent/on-yellow` | `--text-accent-on-yellow` (color) | `--text-color-accent-on-yellow` | `text-accent-on-yellow` | `yellow/50` (#fefce8) | Dark: `yellow/900` (#733e0a) |
| `text/on-color/base` | `--text-on-color-base` (color) | `--text-color-on-color-base` | `text-on-color-base` | `neutral/50` (#f9f9fa) |  |
| `text/on-color/secondary` | `--text-on-color-secondary` (color) | `--text-color-on-color-secondary` | `text-on-color-secondary` | `neutral/100` (#eff0f2) |  |
| `text/on-color/caption` | `--text-on-color-caption` (color) | `--text-color-on-color-caption` | `text-on-color-caption` | `neutral/300` (#d1d5dc) |  |
| `text/caption-2` | `--text-caption-2` (color) | `--text-color-caption-2` | `text-caption-2` | `neutral/500` (#6a7282) |  |

## Semánticos · borde (border) (18)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `border/base` | `--border-base` (color) | `--border-color-base` | `border-base` | `neutral/300` (#d1d5dc) | Dark: `neutral/600` (#4a5565) |
| `border/accent/primary` | `--border-accent-primary` (color) | `--border-color-accent-primary` | `border-accent-primary` | `primary/600` (#1f4e79) | Dark: `primary/500` (#4c7194) |
| `border/accent/green` | `--border-accent-green` (color) | `--border-color-accent-green` | `border-accent-green` | `emerald/600` (#009966) |  |
| `border/accent/orange` | `--border-accent-orange` (color) | `--border-color-accent-orange` | `border-accent-orange` | `orange/700` (#ca3500) |  |
| `border/accent/gray` | `--border-accent-gray` (color) | `--border-color-accent-gray` | `border-accent-gray` | `neutral/600` (#4a5565) |  |
| `border/accent/red` | `--border-accent-red` (color) | `--border-color-accent-red` | `border-accent-red` | `rose/700` (#c70036) |  |
| `border/accent/purple` | `--border-accent-purple` (color) | `--border-color-accent-purple` | `border-accent-purple` | `indigo/700` (#432dd7) |  |
| `border/accent/light-blue` | `--border-accent-light-blue` (color) | `--border-color-accent-light-blue` | `border-accent-light-blue` | `sky/700` (#0069a8) |  |
| `border/accent/yellow` | `--border-accent-yellow` (color) | `--border-color-accent-yellow` | `border-accent-yellow` | `yellow/800` (#894b00) |  |
| `border/action/base` | `--border-action-base` (color) | `--border-color-action-base` | `border-action-base` | `neutral/400` (#99a1af) |  |
| `border/action/primary-event` | `--border-action-primary-event` (color) | `--border-color-action-primary-event` | `border-action-primary-event` | `primary/600` (#1f4e79) |  |
| `border/action/secondary-event` | `--border-action-secondary-event` (color) | `--border-color-action-secondary-event` | `border-action-secondary-event` | `neutral/400` (#99a1af) |  |
| `border/action/secondary` | `--border-action-secondary` (color) | `--border-color-action-secondary` | `border-action-secondary` | `neutral/300` (#d1d5dc) |  |
| `border/on-color` | `--border-on-color` (color) | `--border-color-on-color` | `border-on-color` | `neutral/50` (#f9f9fa) | Dark: `neutral/900` (#101828) |
| `border/feedback/error` | `--border-feedback-error` (color) | `--border-color-feedback-error` | `border-feedback-error` | `rose/700` (#c70036) |  |
| `border/feedback/success` | `--border-feedback-success` (color) | `--border-color-feedback-success` | `border-feedback-success` | `emerald/600` (#009966) |  |
| `border/secondary` | `--border-secondary` (color) | `--border-color-secondary` | `border-secondary` | `neutral/400` (#99a1af) | Dark: `neutral/500` (#6a7282) |
| `border/caption` | `--border-caption` (color) | `--border-color-caption` | `border-caption` | `neutral/200` (#e5e7eb) | Dark: `neutral/750` (#2a3547) |

## Semánticos · gráficos (chart) (20)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `chart/green` | `--chart-green` (color) | `--background-color-chart-green`, `--fill-chart-green`, `--stroke-chart-green` | `bg-chart-green`, `fill-chart-green`, `stroke-chart-green` | `emerald/200` (#a4f4cf) |  |
| `chart/orange` | `--chart-orange` (color) | `--background-color-chart-orange`, `--fill-chart-orange`, `--stroke-chart-orange` | `bg-chart-orange`, `fill-chart-orange`, `stroke-chart-orange` | `orange/200` (#ffd6a8) |  |
| `chart/red` | `--chart-red` (color) | `--background-color-chart-red`, `--fill-chart-red`, `--stroke-chart-red` | `bg-chart-red`, `fill-chart-red`, `stroke-chart-red` | `red/200` (#ffc9c9) |  |
| `chart/gray` | `--chart-gray` (color) | `--background-color-chart-gray`, `--fill-chart-gray`, `--stroke-chart-gray` | `bg-chart-gray`, `fill-chart-gray`, `stroke-chart-gray` | `neutral/300` (#d1d5dc) |  |
| `chart/green-active` | `--chart-green-active` (color) | `--background-color-chart-green-active`, `--fill-chart-green-active`, `--stroke-chart-green-active` | `bg-chart-green-active`, `fill-chart-green-active`, `stroke-chart-green-active` | `emerald/500` (#00bc7d) |  |
| `chart/orange-active` | `--chart-orange-active` (color) | `--background-color-chart-orange-active`, `--fill-chart-orange-active`, `--stroke-chart-orange-active` | `bg-chart-orange-active`, `fill-chart-orange-active`, `stroke-chart-orange-active` | `orange/400` (#ff8904) |  |
| `chart/red-active` | `--chart-red-active` (color) | `--background-color-chart-red-active`, `--fill-chart-red-active`, `--stroke-chart-red-active` | `bg-chart-red-active`, `fill-chart-red-active`, `stroke-chart-red-active` | `red/400` (#ff6467) |  |
| `chart/gray-active` | `--chart-gray-active` (color) | `--background-color-chart-gray-active`, `--fill-chart-gray-active`, `--stroke-chart-gray-active` | `bg-chart-gray-active`, `fill-chart-gray-active`, `stroke-chart-gray-active` | `neutral/500` (#6a7282) |  |
| `chart/primary-1` | `--chart-primary-1` (color) | `--background-color-chart-primary-1`, `--fill-chart-primary-1`, `--stroke-chart-primary-1` | `bg-chart-primary-1`, `fill-chart-primary-1`, `stroke-chart-primary-1` | `primary/400` (#7995af) | Dark: `primary/200` (#d3dce5) |
| `chart/primary-2` | `--chart-primary-2` (color) | `--background-color-chart-primary-2`, `--fill-chart-primary-2`, `--stroke-chart-primary-2` | `bg-chart-primary-2`, `fill-chart-primary-2`, `stroke-chart-primary-2` | `primary/500` (#4c7194) | Dark: `primary/300` (#a5b8c9) |
| `chart/primary-3` | `--chart-primary-3` (color) | `--background-color-chart-primary-3`, `--fill-chart-primary-3`, `--stroke-chart-primary-3` | `bg-chart-primary-3`, `fill-chart-primary-3`, `stroke-chart-primary-3` | `primary/600` (#1f4e79) | Dark: `primary/400` (#7995af) |
| `chart/primary-4` | `--chart-primary-4` (color) | `--background-color-chart-primary-4`, `--fill-chart-primary-4`, `--stroke-chart-primary-4` | `bg-chart-primary-4`, `fill-chart-primary-4`, `stroke-chart-primary-4` | `primary/700` (#193e61) | Dark: `primary/500` (#4c7194) |
| `chart/primary-5` | `--chart-primary-5` (color) | `--background-color-chart-primary-5`, `--fill-chart-primary-5`, `--stroke-chart-primary-5` | `bg-chart-primary-5`, `fill-chart-primary-5`, `stroke-chart-primary-5` | `primary/800` (#132f49) | Dark: `primary/600` (#1f4e79) |
| `chart/primary-6` | `--chart-primary-6` (color) | `--background-color-chart-primary-6`, `--fill-chart-primary-6`, `--stroke-chart-primary-6` | `bg-chart-primary-6`, `fill-chart-primary-6`, `stroke-chart-primary-6` | `primary/900` (#0c1f30) | Dark: `primary/700` (#193e61) |
| `chart/primary-active` | `--chart-primary-active` (color) | `--background-color-chart-primary-active`, `--fill-chart-primary-active`, `--stroke-chart-primary-active` | `bg-chart-primary-active`, `fill-chart-primary-active`, `stroke-chart-primary-active` | `primary/500` (#4c7194) |  |
| `chart/primary` | `--chart-primary` (color) | `--background-color-chart-primary`, `--fill-chart-primary`, `--stroke-chart-primary` | `bg-chart-primary`, `fill-chart-primary`, `stroke-chart-primary` | #a5b8c973 |  |
| `chart/purple` | `--chart-purple` (color) | `--background-color-chart-purple`, `--fill-chart-purple`, `--stroke-chart-purple` | `bg-chart-purple`, `fill-chart-purple`, `stroke-chart-purple` | `purple/200` (#e9d4ff) |  |
| `chart/purple-active` | `--chart-purple-active` (color) | `--background-color-chart-purple-active`, `--fill-chart-purple-active`, `--stroke-chart-purple-active` | `bg-chart-purple-active`, `fill-chart-purple-active`, `stroke-chart-purple-active` | `purple/500` (#ad46ff) |  |
| `chart/light-blue-active` | `--chart-light-blue-active` (color) | `--background-color-chart-light-blue-active`, `--fill-chart-light-blue-active`, `--stroke-chart-light-blue-active` | `bg-chart-light-blue-active`, `fill-chart-light-blue-active`, `stroke-chart-light-blue-active` | `sky/500` (#00a6f4) |  |
| `chart/light-blue` | `--chart-light-blue` (color) | `--background-color-chart-light-blue`, `--fill-chart-light-blue`, `--stroke-chart-light-blue` | `bg-chart-light-blue`, `fill-chart-light-blue`, `stroke-chart-light-blue` | `sky/200` (#b8e6fe) |  |

## Semánticos · color y opacidad de sombra (8)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `shadow/color` | `--shadow-color` (color) | — | — (forma `shadow-elevation-*`) | `neutral/900` (#101828) | Dark: `neutral/1000` (#080c14) |
| `shadow/subtle` | `--shadow-subtle` (opacidad) | — | — (forma `shadow-elevation-*`) | `opacity/05` (5%) | Dark: `opacity/10` (10%) |
| `shadow/default` | `--shadow-default` (opacidad) | — | — (forma `shadow-elevation-*`) | `opacity/10` (10%) | Dark: `opacity/15` (15%) |
| `shadow/strong` | `--shadow-strong` (opacidad) | — | — (forma `shadow-elevation-*`) | `opacity/15` (15%) | Dark: `opacity/20` (20%) |
| `shadow/focus` | `--shadow-focus` (color) | — | — (forma `shadow-focus-ring`) | `primary/200` (#d3dce5) | Dark: `primary/600` (#1f4e79) |
| `(calculado) shadow.color × shadow.subtle` | — (solo código) | `--shadow-color-subtle` | — (dentro de `shadow-elevation-*`) | #1018280d | Dark: #080c141a |
| `(calculado) shadow.color × shadow.default` | — (solo código) | `--shadow-color-default` | — (dentro de `shadow-elevation-*`) | #1018281a | Dark: #080c1426 |
| `(calculado) shadow.color × shadow.strong` | — (solo código) | `--shadow-color-strong` | — (dentro de `shadow-elevation-*`) | #10182826 | Dark: #080c1433 |

## Semánticos · opacidad (1)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `opacity/disabled` | `--opacity-disabled` (opacidad) | `--opacity-disabled` | `opacity-disabled` | `opacity/35` (35%) |  |

## Semánticos · espaciado (17)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `spacing/1` | `--spacing-1` (spacing) | `--padding-1`, `--gap-1`, `--space-1`, `--margin-1` | `p-1`, `gap-1`, `space-y-1`, `m-1` | `scale/50` (4px) |  |
| `spacing/2` | `--spacing-2` (spacing) | `--padding-2`, `--gap-2`, `--space-2`, `--margin-2` | `p-2`, `gap-2`, `space-y-2`, `m-2` | `scale/100` (8px) |  |
| `spacing/3` | `--spacing-3` (spacing) | `--padding-3`, `--gap-3`, `--space-3`, `--margin-3` | `p-3`, `gap-3`, `space-y-3`, `m-3` | `scale/150` (12px) |  |
| `spacing/4` | `--spacing-4` (spacing) | `--padding-4`, `--gap-4`, `--space-4`, `--margin-4` | `p-4`, `gap-4`, `space-y-4`, `m-4` | `scale/200` (16px) |  |
| `spacing/5` | `--spacing-5` (spacing) | `--padding-5`, `--gap-5`, `--space-5`, `--margin-5` | `p-5`, `gap-5`, `space-y-5`, `m-5` | `scale/250` (20px) |  |
| `spacing/6` | `--spacing-6` (spacing) | `--padding-6`, `--gap-6`, `--space-6`, `--margin-6` | `p-6`, `gap-6`, `space-y-6`, `m-6` | `scale/300` (24px) |  |
| `spacing/8` | `--spacing-8` (spacing) | `--padding-8`, `--gap-8`, `--space-8`, `--margin-8` | `p-8`, `gap-8`, `space-y-8`, `m-8` | `scale/400` (32px) |  |
| `spacing/9` | `--spacing-9` (spacing) | `--padding-9`, `--gap-9`, `--space-9`, `--margin-9` | `p-9`, `gap-9`, `space-y-9`, `m-9` | `scale/450` (36px) |  |
| `spacing/10` | `--spacing-10` (spacing) | `--padding-10`, `--gap-10`, `--space-10`, `--margin-10` | `p-10`, `gap-10`, `space-y-10`, `m-10` | `scale/500` (40px) |  |
| `spacing/11` | `--spacing-11` (spacing) | `--padding-11`, `--gap-11`, `--space-11`, `--margin-11` | `p-11`, `gap-11`, `space-y-11`, `m-11` | `scale/550` (44px) |  |
| `spacing/12` | `--spacing-12` (spacing) | `--padding-12`, `--gap-12`, `--space-12`, `--margin-12` | `p-12`, `gap-12`, `space-y-12`, `m-12` | `scale/600` (48px) |  |
| `spacing/14` | `--spacing-14` (spacing) | `--padding-14`, `--gap-14`, `--space-14`, `--margin-14` | `p-14`, `gap-14`, `space-y-14`, `m-14` | `scale/700` (56px) |  |
| `spacing/16` | `--spacing-16` (spacing) | `--padding-16`, `--gap-16`, `--space-16`, `--margin-16` | `p-16`, `gap-16`, `space-y-16`, `m-16` | `scale/800` (64px) |  |
| `spacing/18` | `--spacing-18` (spacing) | `--padding-18`, `--gap-18`, `--space-18`, `--margin-18` | `p-18`, `gap-18`, `space-y-18`, `m-18` | `scale/900` (72px) |  |
| `spacing/20` | `--spacing-20` (spacing) | `--padding-20`, `--gap-20`, `--space-20`, `--margin-20` | `p-20`, `gap-20`, `space-y-20`, `m-20` | `scale/1000` (80px) |  |
| `spacing/22` | `--spacing-22` (spacing) | `--padding-22`, `--gap-22`, `--space-22`, `--margin-22` | `p-22`, `gap-22`, `space-y-22`, `m-22` | `scale/1100` (88px) |  |
| `spacing/24` | `--spacing-24` (spacing) | `--padding-24`, `--gap-24`, `--space-24`, `--margin-24` | `p-24`, `gap-24`, `space-y-24`, `m-24` | `scale/1200` (96px) |  |

## Semánticos · dimensión (103)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `size/1` | `--size-1` (spacing) | `--width-1`, `--min-width-1`, `--max-width-1`, `--height-1`, `--min-height-1`, `--max-height-1`, `--size-1` | `w-1`, `min-w-1`, `max-w-1`, `h-1`, `min-h-1`, `max-h-1`, `size-1` | `scale/50` (4px) |  |
| `size/2` | `--size-2` (spacing) | `--width-2`, `--min-width-2`, `--max-width-2`, `--height-2`, `--min-height-2`, `--max-height-2`, `--size-2` | `w-2`, `min-w-2`, `max-w-2`, `h-2`, `min-h-2`, `max-h-2`, `size-2` | `scale/100` (8px) |  |
| `size/3` | `--size-3` (spacing) | `--width-3`, `--min-width-3`, `--max-width-3`, `--height-3`, `--min-height-3`, `--max-height-3`, `--size-3` | `w-3`, `min-w-3`, `max-w-3`, `h-3`, `min-h-3`, `max-h-3`, `size-3` | `scale/150` (12px) |  |
| `size/4` | `--size-4` (spacing) | `--width-4`, `--min-width-4`, `--max-width-4`, `--height-4`, `--min-height-4`, `--max-height-4`, `--size-4` | `w-4`, `min-w-4`, `max-w-4`, `h-4`, `min-h-4`, `max-h-4`, `size-4` | `scale/200` (16px) |  |
| `size/5` | `--size-5` (spacing) | `--width-5`, `--min-width-5`, `--max-width-5`, `--height-5`, `--min-height-5`, `--max-height-5`, `--size-5` | `w-5`, `min-w-5`, `max-w-5`, `h-5`, `min-h-5`, `max-h-5`, `size-5` | `scale/250` (20px) |  |
| `size/6` | `--size-6` (spacing) | `--width-6`, `--min-width-6`, `--max-width-6`, `--height-6`, `--min-height-6`, `--max-height-6`, `--size-6` | `w-6`, `min-w-6`, `max-w-6`, `h-6`, `min-h-6`, `max-h-6`, `size-6` | `scale/300` (24px) |  |
| `size/8` | `--size-8` (spacing) | `--width-8`, `--min-width-8`, `--max-width-8`, `--height-8`, `--min-height-8`, `--max-height-8`, `--size-8` | `w-8`, `min-w-8`, `max-w-8`, `h-8`, `min-h-8`, `max-h-8`, `size-8` | `scale/400` (32px) |  |
| `size/9` | `--size-9` (spacing) | `--width-9`, `--min-width-9`, `--max-width-9`, `--height-9`, `--min-height-9`, `--max-height-9`, `--size-9` | `w-9`, `min-w-9`, `max-w-9`, `h-9`, `min-h-9`, `max-h-9`, `size-9` | `scale/450` (36px) |  |
| `size/10` | `--size-10` (spacing) | `--width-10`, `--min-width-10`, `--max-width-10`, `--height-10`, `--min-height-10`, `--max-height-10`, `--size-10` | `w-10`, `min-w-10`, `max-w-10`, `h-10`, `min-h-10`, `max-h-10`, `size-10` | `scale/500` (40px) |  |
| `size/11` | `--size-11` (spacing) | `--width-11`, `--min-width-11`, `--max-width-11`, `--height-11`, `--min-height-11`, `--max-height-11`, `--size-11` | `w-11`, `min-w-11`, `max-w-11`, `h-11`, `min-h-11`, `max-h-11`, `size-11` | `scale/550` (44px) |  |
| `size/12` | `--size-12` (spacing) | `--width-12`, `--min-width-12`, `--max-width-12`, `--height-12`, `--min-height-12`, `--max-height-12`, `--size-12` | `w-12`, `min-w-12`, `max-w-12`, `h-12`, `min-h-12`, `max-h-12`, `size-12` | `scale/600` (48px) |  |
| `size/14` | `--size-14` (spacing) | `--width-14`, `--min-width-14`, `--max-width-14`, `--height-14`, `--min-height-14`, `--max-height-14`, `--size-14` | `w-14`, `min-w-14`, `max-w-14`, `h-14`, `min-h-14`, `max-h-14`, `size-14` | `scale/700` (56px) |  |
| `size/16` | `--size-16` (spacing) | `--width-16`, `--min-width-16`, `--max-width-16`, `--height-16`, `--min-height-16`, `--max-height-16`, `--size-16` | `w-16`, `min-w-16`, `max-w-16`, `h-16`, `min-h-16`, `max-h-16`, `size-16` | `scale/800` (64px) |  |
| `size/18` | `--size-18` (spacing) | `--width-18`, `--min-width-18`, `--max-width-18`, `--height-18`, `--min-height-18`, `--max-height-18`, `--size-18` | `w-18`, `min-w-18`, `max-w-18`, `h-18`, `min-h-18`, `max-h-18`, `size-18` | `scale/900` (72px) |  |
| `size/20` | `--size-20` (spacing) | `--width-20`, `--min-width-20`, `--max-width-20`, `--height-20`, `--min-height-20`, `--max-height-20`, `--size-20` | `w-20`, `min-w-20`, `max-w-20`, `h-20`, `min-h-20`, `max-h-20`, `size-20` | `scale/1000` (80px) |  |
| `size/22` | `--size-22` (spacing) | `--width-22`, `--min-width-22`, `--max-width-22`, `--height-22`, `--min-height-22`, `--max-height-22`, `--size-22` | `w-22`, `min-w-22`, `max-w-22`, `h-22`, `min-h-22`, `max-h-22`, `size-22` | `scale/1100` (88px) |  |
| `size/24` | `--size-24` (spacing) | `--width-24`, `--min-width-24`, `--max-width-24`, `--height-24`, `--min-height-24`, `--max-height-24`, `--size-24` | `w-24`, `min-w-24`, `max-w-24`, `h-24`, `min-h-24`, `max-h-24`, `size-24` | `scale/1200` (96px) |  |
| `size/28` | `--size-28` (spacing) | `--width-28`, `--min-width-28`, `--max-width-28`, `--height-28`, `--min-height-28`, `--max-height-28`, `--size-28` | `w-28`, `min-w-28`, `max-w-28`, `h-28`, `min-h-28`, `max-h-28`, `size-28` | `scale/1400` (112px) |  |
| `size/32` | `--size-32` (spacing) | `--width-32`, `--min-width-32`, `--max-width-32`, `--height-32`, `--min-height-32`, `--max-height-32`, `--size-32` | `w-32`, `min-w-32`, `max-w-32`, `h-32`, `min-h-32`, `max-h-32`, `size-32` | `scale/1600` (128px) |  |
| `size/36` | `--size-36` (spacing) | `--width-36`, `--min-width-36`, `--max-width-36`, `--height-36`, `--min-height-36`, `--max-height-36`, `--size-36` | `w-36`, `min-w-36`, `max-w-36`, `h-36`, `min-h-36`, `max-h-36`, `size-36` | `scale/1800` (144px) |  |
| `size/40` | `--size-40` (spacing) | `--width-40`, `--min-width-40`, `--max-width-40`, `--height-40`, `--min-height-40`, `--max-height-40`, `--size-40` | `w-40`, `min-w-40`, `max-w-40`, `h-40`, `min-h-40`, `max-h-40`, `size-40` | `scale/2000` (160px) |  |
| `size/44` | `--size-44` (spacing) | `--width-44`, `--min-width-44`, `--max-width-44`, `--height-44`, `--min-height-44`, `--max-height-44`, `--size-44` | `w-44`, `min-w-44`, `max-w-44`, `h-44`, `min-h-44`, `max-h-44`, `size-44` | `scale/2200` (176px) |  |
| `size/48` | `--size-48` (spacing) | `--width-48`, `--min-width-48`, `--max-width-48`, `--height-48`, `--min-height-48`, `--max-height-48`, `--size-48` | `w-48`, `min-w-48`, `max-w-48`, `h-48`, `min-h-48`, `max-h-48`, `size-48` | `scale/2400` (192px) |  |
| `size/52` | `--size-52` (spacing) | `--width-52`, `--min-width-52`, `--max-width-52`, `--height-52`, `--min-height-52`, `--max-height-52`, `--size-52` | `w-52`, `min-w-52`, `max-w-52`, `h-52`, `min-h-52`, `max-h-52`, `size-52` | `scale/2600` (208px) |  |
| `size/56` | `--size-56` (spacing) | `--width-56`, `--min-width-56`, `--max-width-56`, `--height-56`, `--min-height-56`, `--max-height-56`, `--size-56` | `w-56`, `min-w-56`, `max-w-56`, `h-56`, `min-h-56`, `max-h-56`, `size-56` | `scale/2800` (224px) |  |
| `size/60` | `--size-60` (spacing) | `--width-60`, `--min-width-60`, `--max-width-60`, `--height-60`, `--min-height-60`, `--max-height-60`, `--size-60` | `w-60`, `min-w-60`, `max-w-60`, `h-60`, `min-h-60`, `max-h-60`, `size-60` | `scale/3000` (240px) |  |
| `size/64` | `--size-64` (spacing) | `--width-64`, `--min-width-64`, `--max-width-64`, `--height-64`, `--min-height-64`, `--max-height-64`, `--size-64` | `w-64`, `min-w-64`, `max-w-64`, `h-64`, `min-h-64`, `max-h-64`, `size-64` | `scale/3200` (256px) |  |
| `size/68` | `--size-68` (spacing) | `--width-68`, `--min-width-68`, `--max-width-68`, `--height-68`, `--min-height-68`, `--max-height-68`, `--size-68` | `w-68`, `min-w-68`, `max-w-68`, `h-68`, `min-h-68`, `max-h-68`, `size-68` | `scale/3400` (272px) |  |
| `size/72` | `--size-72` (spacing) | `--width-72`, `--min-width-72`, `--max-width-72`, `--height-72`, `--min-height-72`, `--max-height-72`, `--size-72` | `w-72`, `min-w-72`, `max-w-72`, `h-72`, `min-h-72`, `max-h-72`, `size-72` | `scale/3600` (288px) |  |
| `size/76` | `--size-76` (spacing) | `--width-76`, `--min-width-76`, `--max-width-76`, `--height-76`, `--min-height-76`, `--max-height-76`, `--size-76` | `w-76`, `min-w-76`, `max-w-76`, `h-76`, `min-h-76`, `max-h-76`, `size-76` | `scale/3800` (304px) |  |
| `size/80` | `--size-80` (spacing) | `--width-80`, `--min-width-80`, `--max-width-80`, `--height-80`, `--min-height-80`, `--max-height-80`, `--size-80` | `w-80`, `min-w-80`, `max-w-80`, `h-80`, `min-h-80`, `max-h-80`, `size-80` | `scale/4000` (320px) |  |
| `size/84` | `--size-84` (spacing) | `--width-84`, `--min-width-84`, `--max-width-84`, `--height-84`, `--min-height-84`, `--max-height-84`, `--size-84` | `w-84`, `min-w-84`, `max-w-84`, `h-84`, `min-h-84`, `max-h-84`, `size-84` | `scale/4200` (336px) |  |
| `size/88` | `--size-88` (spacing) | `--width-88`, `--min-width-88`, `--max-width-88`, `--height-88`, `--min-height-88`, `--max-height-88`, `--size-88` | `w-88`, `min-w-88`, `max-w-88`, `h-88`, `min-h-88`, `max-h-88`, `size-88` | `scale/4400` (352px) |  |
| `size/92` | `--size-92` (spacing) | `--width-92`, `--min-width-92`, `--max-width-92`, `--height-92`, `--min-height-92`, `--max-height-92`, `--size-92` | `w-92`, `min-w-92`, `max-w-92`, `h-92`, `min-h-92`, `max-h-92`, `size-92` | `scale/4600` (368px) |  |
| `size/96` | `--size-96` (spacing) | `--width-96`, `--min-width-96`, `--max-width-96`, `--height-96`, `--min-height-96`, `--max-height-96`, `--size-96` | `w-96`, `min-w-96`, `max-w-96`, `h-96`, `min-h-96`, `max-h-96`, `size-96` | `scale/4800` (384px) |  |
| `size/100` | `--size-100` (spacing) | `--width-100`, `--min-width-100`, `--max-width-100`, `--height-100`, `--min-height-100`, `--max-height-100`, `--size-100` | `w-100`, `min-w-100`, `max-w-100`, `h-100`, `min-h-100`, `max-h-100`, `size-100` | `scale/5000` (400px) |  |
| `size/104` | `--size-104` (spacing) | `--width-104`, `--min-width-104`, `--max-width-104`, `--height-104`, `--min-height-104`, `--max-height-104`, `--size-104` | `w-104`, `min-w-104`, `max-w-104`, `h-104`, `min-h-104`, `max-h-104`, `size-104` | `scale/5200` (416px) |  |
| `size/108` | `--size-108` (spacing) | `--width-108`, `--min-width-108`, `--max-width-108`, `--height-108`, `--min-height-108`, `--max-height-108`, `--size-108` | `w-108`, `min-w-108`, `max-w-108`, `h-108`, `min-h-108`, `max-h-108`, `size-108` | `scale/5400` (432px) |  |
| `size/112` | `--size-112` (spacing) | `--width-112`, `--min-width-112`, `--max-width-112`, `--height-112`, `--min-height-112`, `--max-height-112`, `--size-112` | `w-112`, `min-w-112`, `max-w-112`, `h-112`, `min-h-112`, `max-h-112`, `size-112` | `scale/5600` (448px) |  |
| `size/116` | `--size-116` (spacing) | `--width-116`, `--min-width-116`, `--max-width-116`, `--height-116`, `--min-height-116`, `--max-height-116`, `--size-116` | `w-116`, `min-w-116`, `max-w-116`, `h-116`, `min-h-116`, `max-h-116`, `size-116` | `scale/5800` (464px) |  |
| `size/120` | `--size-120` (spacing) | `--width-120`, `--min-width-120`, `--max-width-120`, `--height-120`, `--min-height-120`, `--max-height-120`, `--size-120` | `w-120`, `min-w-120`, `max-w-120`, `h-120`, `min-h-120`, `max-h-120`, `size-120` | `scale/6000` (480px) |  |
| `size/124` | `--size-124` (spacing) | `--width-124`, `--min-width-124`, `--max-width-124`, `--height-124`, `--min-height-124`, `--max-height-124`, `--size-124` | `w-124`, `min-w-124`, `max-w-124`, `h-124`, `min-h-124`, `max-h-124`, `size-124` | `scale/6200` (496px) |  |
| `size/128` | `--size-128` (spacing) | `--width-128`, `--min-width-128`, `--max-width-128`, `--height-128`, `--min-height-128`, `--max-height-128`, `--size-128` | `w-128`, `min-w-128`, `max-w-128`, `h-128`, `min-h-128`, `max-h-128`, `size-128` | `scale/6400` (512px) |  |
| `size/132` | `--size-132` (spacing) | `--width-132`, `--min-width-132`, `--max-width-132`, `--height-132`, `--min-height-132`, `--max-height-132`, `--size-132` | `w-132`, `min-w-132`, `max-w-132`, `h-132`, `min-h-132`, `max-h-132`, `size-132` | `scale/6600` (528px) |  |
| `size/136` | `--size-136` (spacing) | `--width-136`, `--min-width-136`, `--max-width-136`, `--height-136`, `--min-height-136`, `--max-height-136`, `--size-136` | `w-136`, `min-w-136`, `max-w-136`, `h-136`, `min-h-136`, `max-h-136`, `size-136` | `scale/6800` (544px) |  |
| `size/140` | `--size-140` (spacing) | `--width-140`, `--min-width-140`, `--max-width-140`, `--height-140`, `--min-height-140`, `--max-height-140`, `--size-140` | `w-140`, `min-w-140`, `max-w-140`, `h-140`, `min-h-140`, `max-h-140`, `size-140` | `scale/7000` (560px) |  |
| `size/144` | `--size-144` (spacing) | `--width-144`, `--min-width-144`, `--max-width-144`, `--height-144`, `--min-height-144`, `--max-height-144`, `--size-144` | `w-144`, `min-w-144`, `max-w-144`, `h-144`, `min-h-144`, `max-h-144`, `size-144` | `scale/7200` (576px) |  |
| `size/148` | `--size-148` (spacing) | `--width-148`, `--min-width-148`, `--max-width-148`, `--height-148`, `--min-height-148`, `--max-height-148`, `--size-148` | `w-148`, `min-w-148`, `max-w-148`, `h-148`, `min-h-148`, `max-h-148`, `size-148` | `scale/7400` (592px) |  |
| `size/152` | `--size-152` (spacing) | `--width-152`, `--min-width-152`, `--max-width-152`, `--height-152`, `--min-height-152`, `--max-height-152`, `--size-152` | `w-152`, `min-w-152`, `max-w-152`, `h-152`, `min-h-152`, `max-h-152`, `size-152` | `scale/7600` (608px) |  |
| `size/156` | `--size-156` (spacing) | `--width-156`, `--min-width-156`, `--max-width-156`, `--height-156`, `--min-height-156`, `--max-height-156`, `--size-156` | `w-156`, `min-w-156`, `max-w-156`, `h-156`, `min-h-156`, `max-h-156`, `size-156` | `scale/7800` (624px) |  |
| `size/160` | `--size-160` (spacing) | `--width-160`, `--min-width-160`, `--max-width-160`, `--height-160`, `--min-height-160`, `--max-height-160`, `--size-160` | `w-160`, `min-w-160`, `max-w-160`, `h-160`, `min-h-160`, `max-h-160`, `size-160` | `scale/8000` (640px) |  |
| `size/164` | `--size-164` (spacing) | `--width-164`, `--min-width-164`, `--max-width-164`, `--height-164`, `--min-height-164`, `--max-height-164`, `--size-164` | `w-164`, `min-w-164`, `max-w-164`, `h-164`, `min-h-164`, `max-h-164`, `size-164` | `scale/8200` (656px) |  |
| `size/168` | `--size-168` (spacing) | `--width-168`, `--min-width-168`, `--max-width-168`, `--height-168`, `--min-height-168`, `--max-height-168`, `--size-168` | `w-168`, `min-w-168`, `max-w-168`, `h-168`, `min-h-168`, `max-h-168`, `size-168` | `scale/8400` (672px) |  |
| `size/172` | `--size-172` (spacing) | `--width-172`, `--min-width-172`, `--max-width-172`, `--height-172`, `--min-height-172`, `--max-height-172`, `--size-172` | `w-172`, `min-w-172`, `max-w-172`, `h-172`, `min-h-172`, `max-h-172`, `size-172` | `scale/8600` (688px) |  |
| `size/176` | `--size-176` (spacing) | `--width-176`, `--min-width-176`, `--max-width-176`, `--height-176`, `--min-height-176`, `--max-height-176`, `--size-176` | `w-176`, `min-w-176`, `max-w-176`, `h-176`, `min-h-176`, `max-h-176`, `size-176` | `scale/8800` (704px) |  |
| `size/180` | `--size-180` (spacing) | `--width-180`, `--min-width-180`, `--max-width-180`, `--height-180`, `--min-height-180`, `--max-height-180`, `--size-180` | `w-180`, `min-w-180`, `max-w-180`, `h-180`, `min-h-180`, `max-h-180`, `size-180` | `scale/9000` (720px) |  |
| `size/184` | `--size-184` (spacing) | `--width-184`, `--min-width-184`, `--max-width-184`, `--height-184`, `--min-height-184`, `--max-height-184`, `--size-184` | `w-184`, `min-w-184`, `max-w-184`, `h-184`, `min-h-184`, `max-h-184`, `size-184` | `scale/9200` (736px) |  |
| `size/188` | `--size-188` (spacing) | `--width-188`, `--min-width-188`, `--max-width-188`, `--height-188`, `--min-height-188`, `--max-height-188`, `--size-188` | `w-188`, `min-w-188`, `max-w-188`, `h-188`, `min-h-188`, `max-h-188`, `size-188` | `scale/9400` (752px) |  |
| `size/192` | `--size-192` (spacing) | `--width-192`, `--min-width-192`, `--max-width-192`, `--height-192`, `--min-height-192`, `--max-height-192`, `--size-192` | `w-192`, `min-w-192`, `max-w-192`, `h-192`, `min-h-192`, `max-h-192`, `size-192` | `scale/9600` (768px) |  |
| `size/196` | `--size-196` (spacing) | `--width-196`, `--min-width-196`, `--max-width-196`, `--height-196`, `--min-height-196`, `--max-height-196`, `--size-196` | `w-196`, `min-w-196`, `max-w-196`, `h-196`, `min-h-196`, `max-h-196`, `size-196` | `scale/9800` (784px) |  |
| `size/200` | `--size-200` (spacing) | `--width-200`, `--min-width-200`, `--max-width-200`, `--height-200`, `--min-height-200`, `--max-height-200`, `--size-200` | `w-200`, `min-w-200`, `max-w-200`, `h-200`, `min-h-200`, `max-h-200`, `size-200` | `scale/10000` (800px) |  |
| `size/204` | `--size-204` (spacing) | `--width-204`, `--min-width-204`, `--max-width-204`, `--height-204`, `--min-height-204`, `--max-height-204`, `--size-204` | `w-204`, `min-w-204`, `max-w-204`, `h-204`, `min-h-204`, `max-h-204`, `size-204` | `scale/10200` (816px) |  |
| `size/208` | `--size-208` (spacing) | `--width-208`, `--min-width-208`, `--max-width-208`, `--height-208`, `--min-height-208`, `--max-height-208`, `--size-208` | `w-208`, `min-w-208`, `max-w-208`, `h-208`, `min-h-208`, `max-h-208`, `size-208` | `scale/10400` (832px) |  |
| `size/212` | `--size-212` (spacing) | `--width-212`, `--min-width-212`, `--max-width-212`, `--height-212`, `--min-height-212`, `--max-height-212`, `--size-212` | `w-212`, `min-w-212`, `max-w-212`, `h-212`, `min-h-212`, `max-h-212`, `size-212` | `scale/10600` (848px) |  |
| `size/216` | `--size-216` (spacing) | `--width-216`, `--min-width-216`, `--max-width-216`, `--height-216`, `--min-height-216`, `--max-height-216`, `--size-216` | `w-216`, `min-w-216`, `max-w-216`, `h-216`, `min-h-216`, `max-h-216`, `size-216` | `scale/10800` (864px) |  |
| `size/220` | `--size-220` (spacing) | `--width-220`, `--min-width-220`, `--max-width-220`, `--height-220`, `--min-height-220`, `--max-height-220`, `--size-220` | `w-220`, `min-w-220`, `max-w-220`, `h-220`, `min-h-220`, `max-h-220`, `size-220` | `scale/11000` (880px) |  |
| `size/224` | `--size-224` (spacing) | `--width-224`, `--min-width-224`, `--max-width-224`, `--height-224`, `--min-height-224`, `--max-height-224`, `--size-224` | `w-224`, `min-w-224`, `max-w-224`, `h-224`, `min-h-224`, `max-h-224`, `size-224` | `scale/11200` (896px) |  |
| `size/228` | `--size-228` (spacing) | `--width-228`, `--min-width-228`, `--max-width-228`, `--height-228`, `--min-height-228`, `--max-height-228`, `--size-228` | `w-228`, `min-w-228`, `max-w-228`, `h-228`, `min-h-228`, `max-h-228`, `size-228` | `scale/11400` (912px) |  |
| `size/232` | `--size-232` (spacing) | `--width-232`, `--min-width-232`, `--max-width-232`, `--height-232`, `--min-height-232`, `--max-height-232`, `--size-232` | `w-232`, `min-w-232`, `max-w-232`, `h-232`, `min-h-232`, `max-h-232`, `size-232` | `scale/11600` (928px) |  |
| `size/236` | `--size-236` (spacing) | `--width-236`, `--min-width-236`, `--max-width-236`, `--height-236`, `--min-height-236`, `--max-height-236`, `--size-236` | `w-236`, `min-w-236`, `max-w-236`, `h-236`, `min-h-236`, `max-h-236`, `size-236` | `scale/11800` (944px) |  |
| `size/240` | `--size-240` (spacing) | `--width-240`, `--min-width-240`, `--max-width-240`, `--height-240`, `--min-height-240`, `--max-height-240`, `--size-240` | `w-240`, `min-w-240`, `max-w-240`, `h-240`, `min-h-240`, `max-h-240`, `size-240` | `scale/12000` (960px) |  |
| `size/244` | `--size-244` (spacing) | `--width-244`, `--min-width-244`, `--max-width-244`, `--height-244`, `--min-height-244`, `--max-height-244`, `--size-244` | `w-244`, `min-w-244`, `max-w-244`, `h-244`, `min-h-244`, `max-h-244`, `size-244` | `scale/12200` (976px) |  |
| `size/248` | `--size-248` (spacing) | `--width-248`, `--min-width-248`, `--max-width-248`, `--height-248`, `--min-height-248`, `--max-height-248`, `--size-248` | `w-248`, `min-w-248`, `max-w-248`, `h-248`, `min-h-248`, `max-h-248`, `size-248` | `scale/12400` (992px) |  |
| `size/252` | `--size-252` (spacing) | `--width-252`, `--min-width-252`, `--max-width-252`, `--height-252`, `--min-height-252`, `--max-height-252`, `--size-252` | `w-252`, `min-w-252`, `max-w-252`, `h-252`, `min-h-252`, `max-h-252`, `size-252` | `scale/12600` (1008px) |  |
| `size/256` | `--size-256` (spacing) | `--width-256`, `--min-width-256`, `--max-width-256`, `--height-256`, `--min-height-256`, `--max-height-256`, `--size-256` | `w-256`, `min-w-256`, `max-w-256`, `h-256`, `min-h-256`, `max-h-256`, `size-256` | `scale/12800` (1024px) |  |
| `size/260` | `--size-260` (spacing) | `--width-260`, `--min-width-260`, `--max-width-260`, `--height-260`, `--min-height-260`, `--max-height-260`, `--size-260` | `w-260`, `min-w-260`, `max-w-260`, `h-260`, `min-h-260`, `max-h-260`, `size-260` | `scale/13000` (1040px) |  |
| `size/264` | `--size-264` (spacing) | `--width-264`, `--min-width-264`, `--max-width-264`, `--height-264`, `--min-height-264`, `--max-height-264`, `--size-264` | `w-264`, `min-w-264`, `max-w-264`, `h-264`, `min-h-264`, `max-h-264`, `size-264` | `scale/13200` (1056px) |  |
| `size/268` | `--size-268` (spacing) | `--width-268`, `--min-width-268`, `--max-width-268`, `--height-268`, `--min-height-268`, `--max-height-268`, `--size-268` | `w-268`, `min-w-268`, `max-w-268`, `h-268`, `min-h-268`, `max-h-268`, `size-268` | `scale/13400` (1072px) |  |
| `size/272` | `--size-272` (spacing) | `--width-272`, `--min-width-272`, `--max-width-272`, `--height-272`, `--min-height-272`, `--max-height-272`, `--size-272` | `w-272`, `min-w-272`, `max-w-272`, `h-272`, `min-h-272`, `max-h-272`, `size-272` | `scale/13600` (1088px) |  |
| `size/276` | `--size-276` (spacing) | `--width-276`, `--min-width-276`, `--max-width-276`, `--height-276`, `--min-height-276`, `--max-height-276`, `--size-276` | `w-276`, `min-w-276`, `max-w-276`, `h-276`, `min-h-276`, `max-h-276`, `size-276` | `scale/13800` (1104px) |  |
| `size/280` | `--size-280` (spacing) | `--width-280`, `--min-width-280`, `--max-width-280`, `--height-280`, `--min-height-280`, `--max-height-280`, `--size-280` | `w-280`, `min-w-280`, `max-w-280`, `h-280`, `min-h-280`, `max-h-280`, `size-280` | `scale/14000` (1120px) |  |
| `size/284` | `--size-284` (spacing) | `--width-284`, `--min-width-284`, `--max-width-284`, `--height-284`, `--min-height-284`, `--max-height-284`, `--size-284` | `w-284`, `min-w-284`, `max-w-284`, `h-284`, `min-h-284`, `max-h-284`, `size-284` | `scale/14200` (1136px) |  |
| `size/288` | `--size-288` (spacing) | `--width-288`, `--min-width-288`, `--max-width-288`, `--height-288`, `--min-height-288`, `--max-height-288`, `--size-288` | `w-288`, `min-w-288`, `max-w-288`, `h-288`, `min-h-288`, `max-h-288`, `size-288` | `scale/14400` (1152px) |  |
| `size/292` | `--size-292` (spacing) | `--width-292`, `--min-width-292`, `--max-width-292`, `--height-292`, `--min-height-292`, `--max-height-292`, `--size-292` | `w-292`, `min-w-292`, `max-w-292`, `h-292`, `min-h-292`, `max-h-292`, `size-292` | `scale/14600` (1168px) |  |
| `size/296` | `--size-296` (spacing) | `--width-296`, `--min-width-296`, `--max-width-296`, `--height-296`, `--min-height-296`, `--max-height-296`, `--size-296` | `w-296`, `min-w-296`, `max-w-296`, `h-296`, `min-h-296`, `max-h-296`, `size-296` | `scale/14800` (1184px) |  |
| `size/300` | `--size-300` (spacing) | `--width-300`, `--min-width-300`, `--max-width-300`, `--height-300`, `--min-height-300`, `--max-height-300`, `--size-300` | `w-300`, `min-w-300`, `max-w-300`, `h-300`, `min-h-300`, `max-h-300`, `size-300` | `scale/15000` (1200px) |  |
| `size/304` | `--size-304` (spacing) | `--width-304`, `--min-width-304`, `--max-width-304`, `--height-304`, `--min-height-304`, `--max-height-304`, `--size-304` | `w-304`, `min-w-304`, `max-w-304`, `h-304`, `min-h-304`, `max-h-304`, `size-304` | `scale/15200` (1216px) |  |
| `size/308` | `--size-308` (spacing) | `--width-308`, `--min-width-308`, `--max-width-308`, `--height-308`, `--min-height-308`, `--max-height-308`, `--size-308` | `w-308`, `min-w-308`, `max-w-308`, `h-308`, `min-h-308`, `max-h-308`, `size-308` | `scale/15400` (1232px) |  |
| `size/312` | `--size-312` (spacing) | `--width-312`, `--min-width-312`, `--max-width-312`, `--height-312`, `--min-height-312`, `--max-height-312`, `--size-312` | `w-312`, `min-w-312`, `max-w-312`, `h-312`, `min-h-312`, `max-h-312`, `size-312` | `scale/15600` (1248px) |  |
| `size/316` | `--size-316` (spacing) | `--width-316`, `--min-width-316`, `--max-width-316`, `--height-316`, `--min-height-316`, `--max-height-316`, `--size-316` | `w-316`, `min-w-316`, `max-w-316`, `h-316`, `min-h-316`, `max-h-316`, `size-316` | `scale/15800` (1264px) |  |
| `size/320` | `--size-320` (spacing) | `--width-320`, `--min-width-320`, `--max-width-320`, `--height-320`, `--min-height-320`, `--max-height-320`, `--size-320` | `w-320`, `min-w-320`, `max-w-320`, `h-320`, `min-h-320`, `max-h-320`, `size-320` | `scale/16000` (1280px) |  |
| `size/324` | `--size-324` (spacing) | `--width-324`, `--min-width-324`, `--max-width-324`, `--height-324`, `--min-height-324`, `--max-height-324`, `--size-324` | `w-324`, `min-w-324`, `max-w-324`, `h-324`, `min-h-324`, `max-h-324`, `size-324` | `scale/16200` (1296px) |  |
| `size/328` | `--size-328` (spacing) | `--width-328`, `--min-width-328`, `--max-width-328`, `--height-328`, `--min-height-328`, `--max-height-328`, `--size-328` | `w-328`, `min-w-328`, `max-w-328`, `h-328`, `min-h-328`, `max-h-328`, `size-328` | `scale/16400` (1312px) |  |
| `size/332` | `--size-332` (spacing) | `--width-332`, `--min-width-332`, `--max-width-332`, `--height-332`, `--min-height-332`, `--max-height-332`, `--size-332` | `w-332`, `min-w-332`, `max-w-332`, `h-332`, `min-h-332`, `max-h-332`, `size-332` | `scale/16600` (1328px) |  |
| `size/336` | `--size-336` (spacing) | `--width-336`, `--min-width-336`, `--max-width-336`, `--height-336`, `--min-height-336`, `--max-height-336`, `--size-336` | `w-336`, `min-w-336`, `max-w-336`, `h-336`, `min-h-336`, `max-h-336`, `size-336` | `scale/16800` (1344px) |  |
| `size/340` | `--size-340` (spacing) | `--width-340`, `--min-width-340`, `--max-width-340`, `--height-340`, `--min-height-340`, `--max-height-340`, `--size-340` | `w-340`, `min-w-340`, `max-w-340`, `h-340`, `min-h-340`, `max-h-340`, `size-340` | `scale/17000` (1360px) |  |
| `size/344` | `--size-344` (spacing) | `--width-344`, `--min-width-344`, `--max-width-344`, `--height-344`, `--min-height-344`, `--max-height-344`, `--size-344` | `w-344`, `min-w-344`, `max-w-344`, `h-344`, `min-h-344`, `max-h-344`, `size-344` | `scale/17200` (1376px) |  |
| `size/348` | `--size-348` (spacing) | `--width-348`, `--min-width-348`, `--max-width-348`, `--height-348`, `--min-height-348`, `--max-height-348`, `--size-348` | `w-348`, `min-w-348`, `max-w-348`, `h-348`, `min-h-348`, `max-h-348`, `size-348` | `scale/17400` (1392px) |  |
| `size/352` | `--size-352` (spacing) | `--width-352`, `--min-width-352`, `--max-width-352`, `--height-352`, `--min-height-352`, `--max-height-352`, `--size-352` | `w-352`, `min-w-352`, `max-w-352`, `h-352`, `min-h-352`, `max-h-352`, `size-352` | `scale/17600` (1408px) |  |
| `size/356` | `--size-356` (spacing) | `--width-356`, `--min-width-356`, `--max-width-356`, `--height-356`, `--min-height-356`, `--max-height-356`, `--size-356` | `w-356`, `min-w-356`, `max-w-356`, `h-356`, `min-h-356`, `max-h-356`, `size-356` | `scale/17800` (1424px) |  |
| `size/360` | `--size-360` (spacing) | `--width-360`, `--min-width-360`, `--max-width-360`, `--height-360`, `--min-height-360`, `--max-height-360`, `--size-360` | `w-360`, `min-w-360`, `max-w-360`, `h-360`, `min-h-360`, `max-h-360`, `size-360` | `scale/18000` (1440px) |  |
| `size/px` | `--size-px` (spacing) | `--width-px`, `--min-width-px`, `--max-width-px`, `--height-px`, `--min-height-px`, `--max-height-px`, `--size-px` | `w-px`, `min-w-px`, `max-w-px`, `h-px`, `min-h-px`, `max-h-px`, `size-px` | `scale/0` (1px) |  |
| `size/0_5` | `--size-0_5` (spacing) | `--width-0_5`, `--min-width-0_5`, `--max-width-0_5`, `--height-0_5`, `--min-height-0_5`, `--max-height-0_5`, `--size-0_5` | `w-0.5`, `min-w-0.5`, `max-w-0.5`, `h-0.5`, `min-h-0.5`, `max-h-0.5`, `size-0.5` | `scale/25` (2px) |  |

## Semánticos · forma (11)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `rounded/xsm` | `--rounded-xsm` (radius) | `--radius-xsm` | `rounded-xsm` | `scale/50` (4px) |  |
| `rounded/sm` | `--rounded-sm` (radius) | `--radius-sm` | `rounded-sm` | `scale/100` (8px) |  |
| `rounded/md` | `--rounded-md` (radius) | `--radius-md` | `rounded-md` | `scale/150` (12px) |  |
| `rounded/lg` | `--rounded-lg` (radius) | `--radius-lg` | `rounded-lg` | `scale/200` (16px) |  |
| `rounded/xlg` | `--rounded-xlg` (radius) | `--radius-xlg` | `rounded-xlg` | `scale/250` (20px) |  |
| `rounded/full` | `--rounded-full` (radius) | `--radius-full` | `rounded-full` | `scale/full` (9999px) |  |
| `border-width/sm` | — (solo código) | `--border-width-sm` | `border-sm` | `scale/0` (1px) |  |
| `border-width/md` | — (solo código) | `--border-width-md` | `border-md` | `scale/25` (2px) |  |
| `border-width/lg` | — (solo código) | `--border-width-lg` | `border-lg` | `scale/50` (4px) |  |
| `border-width/xlg` | — (solo código) | `--border-width-xlg` | `border-xlg` | `scale/100` (8px) |  |
| `stroke-width/icon` | — (solo código) | `--stroke-width-icon` | `stroke-icon` | 1.5px |  |

## Semánticos · elevación (6)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `shadow/elevation-1` | — (solo código; en Paper se arma con `--shadow-*`) | `--shadow-elevation-1` | `shadow-elevation-1` | 1 capa(s) |  |
| `shadow/elevation-2` | — (solo código; en Paper se arma con `--shadow-*`) | `--shadow-elevation-2` | `shadow-elevation-2` | 2 capa(s) |  |
| `shadow/elevation-3` | — (solo código; en Paper se arma con `--shadow-*`) | `--shadow-elevation-3` | `shadow-elevation-3` | 2 capa(s) |  |
| `shadow/elevation-3-left` | — (solo código; en Paper se arma con `--shadow-*`) | `--shadow-elevation-3-left` | `shadow-elevation-3-left` | 2 capa(s) |  |
| `shadow/elevation-4` | — (solo código; en Paper se arma con `--shadow-*`) | `--shadow-elevation-4` | `shadow-elevation-4` | 2 capa(s) |  |
| `shadow/focus-ring` | — (solo código; en Paper se arma con `--shadow-*`) | `--shadow-focus-ring` | `shadow-focus-ring` | 1 capa(s) |  |

## Semánticos · movimiento (8)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `duration/level-1` | — (solo código) | `--transition-duration-level-1` | `duration-level-1` | 100ms |  |
| `duration/level-2` | — (solo código) | `--transition-duration-level-2` | `duration-level-2` | 150ms |  |
| `duration/level-3` | — (solo código) | `--transition-duration-level-3` | `duration-level-3` | 200ms |  |
| `duration/level-4` | — (solo código) | `--transition-duration-level-4` | `duration-level-4` | 300ms |  |
| `duration/level-5` | — (solo código) | `--transition-duration-level-5` | `duration-level-5` | 400ms |  |
| `ease/enter` | — (solo código) | `--ease-enter` | `ease-enter` | cubic-bezier(0, 0, 0.35, 1) |  |
| `ease/exit` | — (solo código) | `--ease-exit` | `ease-exit` | cubic-bezier(0.65, 0, 1, 1) |  |
| `(por defecto de transition)` | — (solo código) | `--default-transition-duration`, `--default-transition-timing-function` | `transition` | `duration.level-3` (200ms) · `ease.enter` |  |

## Semánticos · tipografía (18)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `font/sans` | `--font-sans` (font) | `--font-sans`, `--default-font-family` | `font-sans` y el texto sin clase | `typography/family` (Manrope) + ui-sans-serif, system-ui, sans-serif |  |
| `text/h1` | `--text-h1` (size), `--leading-h1` (line height), `--tracking-h1` (tracking), `--font-h1` (weight) | `--text-h1` (+ line-height, letter-spacing, font-weight) | `text-h1` | `typography/size/xlg` (24px) / `typography/line-height/xlg` (32px) · `typography/weight/bold` (700) · -0.0063em |  |
| `text/h2` | `--text-h2` (size), `--leading-h2` (line height), `--tracking-h2` (tracking), `--font-h2` (weight) | `--text-h2` (+ line-height, letter-spacing, font-weight) | `text-h2` | `typography/size/lg` (20px) / `typography/line-height/lg` (28px) · `typography/weight/bold` (700) · -0.0052em |  |
| `text/body-lg-regular` | `--text-body-lg-regular` (size), `--leading-body-lg-regular` (line height), `--tracking-body-lg-regular` (tracking), `--font-body-lg-regular` (weight) | `--text-body-lg-regular` (+ line-height, letter-spacing, font-weight) | `text-body-lg-regular` | `typography/size/lg` (20px) / `typography/line-height/lg` (28px) · `typography/weight/regular` (400) · -0.0004em |  |
| `text/body-lg-semibold` | `--text-body-lg-semibold` (size), `--leading-body-lg-semibold` (line height), `--tracking-body-lg-semibold` (tracking), `--font-body-lg-semibold` (weight) | `--text-body-lg-semibold` (+ line-height, letter-spacing, font-weight) | `text-body-lg-semibold` | `typography/size/lg` (20px) / `typography/line-height/lg` (28px) · `typography/weight/semibold` (600) · -0.0004em |  |
| `text/body-lg-bold` | `--text-body-lg-bold` (size), `--leading-body-lg-bold` (line height), `--tracking-body-lg-bold` (tracking), `--font-body-lg-bold` (weight) | `--text-body-lg-bold` (+ line-height, letter-spacing, font-weight) | `text-body-lg-bold` | `typography/size/lg` (20px) / `typography/line-height/lg` (28px) · `typography/weight/bold` (700) · -0.0004em |  |
| `text/body-md-regular` | `--text-body-md-regular` (size), `--leading-body-md-regular` (line height), `--tracking-body-md-regular` (tracking), `--font-body-md-regular` (weight) | `--text-body-md-regular` (+ line-height, letter-spacing, font-weight) | `text-body-md-regular` | `typography/size/md` (16px) / `typography/line-height/md` (24px) · `typography/weight/regular` (400) · 0.007em |  |
| `text/body-md-semibold` | `--text-body-md-semibold` (size), `--leading-body-md-semibold` (line height), `--tracking-body-md-semibold` (tracking), `--font-body-md-semibold` (weight) | `--text-body-md-semibold` (+ line-height, letter-spacing, font-weight) | `text-body-md-semibold` | `typography/size/md` (16px) / `typography/line-height/md` (24px) · `typography/weight/semibold` (600) · 0.007em |  |
| `text/body-md-semibold-underline` | los de `body-md-semibold` | — | `text-body-md-semibold underline` |  |  |
| `text/body-md-bold` | `--text-body-md-bold` (size), `--leading-body-md-bold` (line height), `--tracking-body-md-bold` (tracking), `--font-body-md-bold` (weight) | `--text-body-md-bold` (+ line-height, letter-spacing, font-weight) | `text-body-md-bold` | `typography/size/md` (16px) / `typography/line-height/md` (24px) · `typography/weight/bold` (700) · 0.007em |  |
| `text/body-sm-regular` | `--text-body-sm-regular` (size), `--leading-body-sm-regular` (line height), `--tracking-body-sm-regular` (tracking), `--font-body-sm-regular` (weight) | `--text-body-sm-regular` (+ line-height, letter-spacing, font-weight) | `text-body-sm-regular` | `typography/size/sm` (14px) / `typography/line-height/sm` (20px) · `typography/weight/regular` (400) · 0.0155em |  |
| `text/body-sm-medium` | `--text-body-sm-medium` (size), `--leading-body-sm-medium` (line height), `--tracking-body-sm-medium` (tracking), `--font-body-sm-medium` (weight) | `--text-body-sm-medium` (+ line-height, letter-spacing, font-weight) | `text-body-sm-medium` | `typography/size/sm` (14px) / `typography/line-height/sm` (20px) · `typography/weight/medium` (500) · 0.0155em |  |
| `text/body-sm-medium-underline` | los de `body-sm-medium` | — | `text-body-sm-medium underline` |  |  |
| `text/body-sm-semibold` | `--text-body-sm-semibold` (size), `--leading-body-sm-semibold` (line height), `--tracking-body-sm-semibold` (tracking), `--font-body-sm-semibold` (weight) | `--text-body-sm-semibold` (+ line-height, letter-spacing, font-weight) | `text-body-sm-semibold` | `typography/size/sm` (14px) / `typography/line-height/sm` (20px) · `typography/weight/semibold` (600) · 0.0155em |  |
| `text/body-sm-bold` | `--text-body-sm-bold` (size), `--leading-body-sm-bold` (line height), `--tracking-body-sm-bold` (tracking), `--font-body-sm-bold` (weight) | `--text-body-sm-bold` (+ line-height, letter-spacing, font-weight) | `text-body-sm-bold` | `typography/size/sm` (14px) / `typography/line-height/sm` (20px) · `typography/weight/bold` (700) · 0.0155em |  |
| `text/body-xsm-medium` | `--text-body-xsm-medium` (size), `--leading-body-xsm-medium` (line height), `--tracking-body-xsm-medium` (tracking), `--font-body-xsm-medium` (weight) | `--text-body-xsm-medium` (+ line-height, letter-spacing, font-weight) | `text-body-xsm-medium` | `typography/size/xsm` (12px) / `typography/line-height/xsm` (16px) · `typography/weight/medium` (500) · 0.02em |  |
| `text/body-xsm-semibold` | `--text-body-xsm-semibold` (size), `--leading-body-xsm-semibold` (line height), `--tracking-body-xsm-semibold` (tracking), `--font-body-xsm-semibold` (weight) | `--text-body-xsm-semibold` (+ line-height, letter-spacing, font-weight) | `text-body-xsm-semibold` | `typography/size/xsm` (12px) / `typography/line-height/xsm` (16px) · `typography/weight/semibold` (600) · 0.02em |  |
| `text/body-xsm-bold` | `--text-body-xsm-bold` (size), `--leading-body-xsm-bold` (line height), `--tracking-body-xsm-bold` (tracking), `--font-body-xsm-bold` (weight) | `--text-body-xsm-bold` (+ line-height, letter-spacing, font-weight) | `text-body-xsm-bold` | `typography/size/xsm` (12px) / `typography/line-height/xsm` (16px) · `typography/weight/bold` (700) · 0.02em |  |

## Semánticos · pantallas (5)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `screen-mobile` | `--screen-mobile` (breakpoint) | — (es la base) | — (sin prefijo) | 402px |  |
| `screen-tablet` | `--screen-tablet` (breakpoint) | `--breakpoint-screen-tablet` | `screen-tablet:` | 820px |  |
| `screen-small` | `--screen-small` (breakpoint) | `--breakpoint-screen-small` | `screen-small:` | 1280px |  |
| `screen-standard` | `--screen-standard` (breakpoint) | `--breakpoint-screen-standard` | `screen-standard:` | 1440px |  |
| `screen-large` | `--screen-large` (breakpoint) | `--breakpoint-screen-large` | `screen-large:` | 1920px |  |
