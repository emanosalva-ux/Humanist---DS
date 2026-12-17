# Mapeo de tokens a Tailwind 4 y Paper

> Generado por `tokens/build.mjs` (`npm run tokens`): no editar a mano.

**Regla:** el nombre del token en Paper es el de la clase de Tailwind (`--bg-page` → `bg-page`). La variable de Paper vive en `:root` y el grupo estricto de Tailwind apunta a ella, así cada token solo genera clases en las propiedades que le corresponden (`bg-page` existe, `text-page` no).

**Total:** 909 tokens · Primitivo: 463 · Semántico: 446

- **Primitivo:** variable `--hs-*`. Sin clase y fuera de Paper.
- **Semántico:** nombre en Paper (con su tipo), variable del tema de Tailwind y clases que genera.
- **Valor:** Light y Desktop (base, diseño a 1440 px). **Otro modo:** Dark (`data-theme="dark"`) o Mobile (por debajo de 820px).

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

## Primitivos · tipografía (29)

| Token | Variable | Valor | Otro modo |
|---|---|---|---|
| `typography/family` | `--hs-font-family` | Manrope |  |
| `typography/weight/regular` | `--hs-font-weight-regular` | 400 | Mobile: 450 |
| `typography/weight/medium` | `--hs-font-weight-medium` | 500 | Mobile: 550 |
| `typography/weight/semibold` | `--hs-font-weight-semibold` | 600 | Mobile: 650 |
| `typography/weight/bold` | `--hs-font-weight-bold` | 700 | Mobile: 750 |
| `typography/weight/extrabold` | `--hs-font-weight-extrabold` | 800 |  |
| `typography/weight/black` | `--hs-font-weight-black` | 900 |  |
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
| `text/base` | `--text-base` (color) | `--text-color-base` | `text-base` | `neutral/800` (#1e2939) | Dark: `neutral/100` (#eff0f2) |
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

## Semánticos · color y opacidad de sombra (5)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `shadow/color` | `--shadow-color` (color) | — | — (forma `shadow-elevation-*`) | `neutral/900` (#101828) | Dark: `neutral/1000` (#080c14) |
| `shadow/subtle` | `--shadow-subtle` (opacidad) | — | — (forma `shadow-elevation-*`) | `opacity/05` (5%) | Dark: `opacity/10` (10%) |
| `shadow/default` | `--shadow-default` (opacidad) | — | — (forma `shadow-elevation-*`) | `opacity/10` (10%) | Dark: `opacity/15` (15%) |
| `shadow/strong` | `--shadow-strong` (opacidad) | — | — (forma `shadow-elevation-*`) | `opacity/15` (15%) | Dark: `opacity/20` (20%) |
| `shadow/focus` | `--shadow-focus` (color) | — | — (forma `shadow-focus-ring`) | `primary/200` (#d3dce5) | Dark: `primary/600` (#1f4e79) |

## Semánticos · opacidad (1)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `opacity/disabled` | `--opacity-disabled` (opacidad) | `--opacity-disabled` | `opacity-disabled` | `opacity/35` (35%) |  |

## Semánticos · espaciado (85)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `level-1` | `--level-1` (spacing) | `--padding-level-1`, `--gap-level-1`, `--space-level-1`, `--margin-level-1` | `p-level-1`, `gap-level-1`, `space-y-level-1`, `m-level-1` | `scale/50` (4px) |  |
| `level-2` | `--level-2` (spacing) | `--padding-level-2`, `--gap-level-2`, `--space-level-2`, `--margin-level-2` | `p-level-2`, `gap-level-2`, `space-y-level-2`, `m-level-2` | `scale/100` (8px) |  |
| `level-3` | `--level-3` (spacing) | `--padding-level-3`, `--gap-level-3`, `--space-level-3`, `--margin-level-3` | `p-level-3`, `gap-level-3`, `space-y-level-3`, `m-level-3` | `scale/150` (12px) |  |
| `level-4` | `--level-4` (spacing) | `--padding-level-4`, `--gap-level-4`, `--space-level-4`, `--margin-level-4` | `p-level-4`, `gap-level-4`, `space-y-level-4`, `m-level-4` | `scale/200` (16px) |  |
| `level-5` | `--level-5` (spacing) | `--padding-level-5`, `--gap-level-5`, `--space-level-5`, `--margin-level-5` | `p-level-5`, `gap-level-5`, `space-y-level-5`, `m-level-5` | `scale/250` (20px) |  |
| `level-6` | `--level-6` (spacing) | `--padding-level-6`, `--gap-level-6`, `--space-level-6`, `--margin-level-6` | `p-level-6`, `gap-level-6`, `space-y-level-6`, `m-level-6` | `scale/300` (24px) |  |
| `level-7` | `--level-7` (spacing) | `--padding-level-7`, `--gap-level-7`, `--space-level-7`, `--margin-level-7` | `p-level-7`, `gap-level-7`, `space-y-level-7`, `m-level-7` | `scale/400` (32px) |  |
| `level-8` | `--level-8` (spacing) | `--padding-level-8`, `--gap-level-8`, `--space-level-8`, `--margin-level-8` | `p-level-8`, `gap-level-8`, `space-y-level-8`, `m-level-8` | `scale/450` (36px) |  |
| `level-9` | `--level-9` (spacing) | `--padding-level-9`, `--gap-level-9`, `--space-level-9`, `--margin-level-9` | `p-level-9`, `gap-level-9`, `space-y-level-9`, `m-level-9` | `scale/500` (40px) |  |
| `level-10` | `--level-10` (spacing) | `--padding-level-10`, `--gap-level-10`, `--space-level-10`, `--margin-level-10` | `p-level-10`, `gap-level-10`, `space-y-level-10`, `m-level-10` | `scale/550` (44px) |  |
| `level-11` | `--level-11` (spacing) | `--padding-level-11`, `--gap-level-11`, `--space-level-11`, `--margin-level-11` | `p-level-11`, `gap-level-11`, `space-y-level-11`, `m-level-11` | `scale/600` (48px) |  |
| `level-12` | `--level-12` (spacing) | `--padding-level-12`, `--gap-level-12`, `--space-level-12`, `--margin-level-12` | `p-level-12`, `gap-level-12`, `space-y-level-12`, `m-level-12` | `scale/700` (56px) |  |
| `level-13` | `--level-13` (spacing) | `--padding-level-13`, `--gap-level-13`, `--space-level-13`, `--margin-level-13` | `p-level-13`, `gap-level-13`, `space-y-level-13`, `m-level-13` | `scale/800` (64px) |  |
| `level-14` | `--level-14` (spacing) | `--padding-level-14`, `--gap-level-14`, `--space-level-14`, `--margin-level-14` | `p-level-14`, `gap-level-14`, `space-y-level-14`, `m-level-14` | `scale/900` (72px) |  |
| `level-15` | `--level-15` (spacing) | `--padding-level-15`, `--gap-level-15`, `--space-level-15`, `--margin-level-15` | `p-level-15`, `gap-level-15`, `space-y-level-15`, `m-level-15` | `scale/1000` (80px) |  |
| `level-16` | `--level-16` (spacing) | `--padding-level-16`, `--gap-level-16`, `--space-level-16`, `--margin-level-16` | `p-level-16`, `gap-level-16`, `space-y-level-16`, `m-level-16` | `scale/1100` (88px) |  |
| `level-17` | `--level-17` (spacing) | `--padding-level-17`, `--gap-level-17`, `--space-level-17`, `--margin-level-17` | `p-level-17`, `gap-level-17`, `space-y-level-17`, `m-level-17` | `scale/1200` (96px) |  |
| `level-18` | `--level-18` (spacing) | `--padding-level-18`, `--gap-level-18`, `--space-level-18`, `--margin-level-18` | `p-level-18`, `gap-level-18`, `space-y-level-18`, `m-level-18` | `scale/1300` (104px) |  |
| `level-19` | `--level-19` (spacing) | `--padding-level-19`, `--gap-level-19`, `--space-level-19`, `--margin-level-19` | `p-level-19`, `gap-level-19`, `space-y-level-19`, `m-level-19` | `scale/1400` (112px) |  |
| `level-20` | `--level-20` (spacing) | `--padding-level-20`, `--gap-level-20`, `--space-level-20`, `--margin-level-20` | `p-level-20`, `gap-level-20`, `space-y-level-20`, `m-level-20` | `scale/1500` (120px) |  |
| `level-21` | `--level-21` (spacing) | `--padding-level-21`, `--gap-level-21`, `--space-level-21`, `--margin-level-21` | `p-level-21`, `gap-level-21`, `space-y-level-21`, `m-level-21` | `scale/1600` (128px) |  |
| `level-22` | `--level-22` (spacing) | `--padding-level-22`, `--gap-level-22`, `--space-level-22`, `--margin-level-22` | `p-level-22`, `gap-level-22`, `space-y-level-22`, `m-level-22` | `scale/1700` (136px) |  |
| `level-23` | `--level-23` (spacing) | `--padding-level-23`, `--gap-level-23`, `--space-level-23`, `--margin-level-23` | `p-level-23`, `gap-level-23`, `space-y-level-23`, `m-level-23` | `scale/1800` (144px) |  |
| `level-24` | `--level-24` (spacing) | `--padding-level-24`, `--gap-level-24`, `--space-level-24`, `--margin-level-24` | `p-level-24`, `gap-level-24`, `space-y-level-24`, `m-level-24` | `scale/1900` (152px) |  |
| `level-25` | `--level-25` (spacing) | `--padding-level-25`, `--gap-level-25`, `--space-level-25`, `--margin-level-25` | `p-level-25`, `gap-level-25`, `space-y-level-25`, `m-level-25` | `scale/2000` (160px) |  |
| `level-26` | `--level-26` (spacing) | `--padding-level-26`, `--gap-level-26`, `--space-level-26`, `--margin-level-26` | `p-level-26`, `gap-level-26`, `space-y-level-26`, `m-level-26` | `scale/2100` (168px) |  |
| `level-27` | `--level-27` (spacing) | `--padding-level-27`, `--gap-level-27`, `--space-level-27`, `--margin-level-27` | `p-level-27`, `gap-level-27`, `space-y-level-27`, `m-level-27` | `scale/2200` (176px) |  |
| `level-28` | `--level-28` (spacing) | `--padding-level-28`, `--gap-level-28`, `--space-level-28`, `--margin-level-28` | `p-level-28`, `gap-level-28`, `space-y-level-28`, `m-level-28` | `scale/2300` (184px) |  |
| `level-29` | `--level-29` (spacing) | `--padding-level-29`, `--gap-level-29`, `--space-level-29`, `--margin-level-29` | `p-level-29`, `gap-level-29`, `space-y-level-29`, `m-level-29` | `scale/2400` (192px) |  |
| `level-30` | `--level-30` (spacing) | `--padding-level-30`, `--gap-level-30`, `--space-level-30`, `--margin-level-30` | `p-level-30`, `gap-level-30`, `space-y-level-30`, `m-level-30` | `scale/2500` (200px) |  |
| `level-31` | `--level-31` (spacing) | `--padding-level-31`, `--gap-level-31`, `--space-level-31`, `--margin-level-31` | `p-level-31`, `gap-level-31`, `space-y-level-31`, `m-level-31` | `scale/2600` (208px) |  |
| `level-32` | `--level-32` (spacing) | `--padding-level-32`, `--gap-level-32`, `--space-level-32`, `--margin-level-32` | `p-level-32`, `gap-level-32`, `space-y-level-32`, `m-level-32` | `scale/2700` (216px) |  |
| `level-33` | `--level-33` (spacing) | `--padding-level-33`, `--gap-level-33`, `--space-level-33`, `--margin-level-33` | `p-level-33`, `gap-level-33`, `space-y-level-33`, `m-level-33` | `scale/2800` (224px) |  |
| `level-34` | `--level-34` (spacing) | `--padding-level-34`, `--gap-level-34`, `--space-level-34`, `--margin-level-34` | `p-level-34`, `gap-level-34`, `space-y-level-34`, `m-level-34` | `scale/2900` (232px) |  |
| `level-35` | `--level-35` (spacing) | `--padding-level-35`, `--gap-level-35`, `--space-level-35`, `--margin-level-35` | `p-level-35`, `gap-level-35`, `space-y-level-35`, `m-level-35` | `scale/3000` (240px) |  |
| `level-36` | `--level-36` (spacing) | `--padding-level-36`, `--gap-level-36`, `--space-level-36`, `--margin-level-36` | `p-level-36`, `gap-level-36`, `space-y-level-36`, `m-level-36` | `scale/3100` (248px) |  |
| `level-37` | `--level-37` (spacing) | `--padding-level-37`, `--gap-level-37`, `--space-level-37`, `--margin-level-37` | `p-level-37`, `gap-level-37`, `space-y-level-37`, `m-level-37` | `scale/3200` (256px) |  |
| `level-38` | `--level-38` (spacing) | `--padding-level-38`, `--gap-level-38`, `--space-level-38`, `--margin-level-38` | `p-level-38`, `gap-level-38`, `space-y-level-38`, `m-level-38` | `scale/3300` (264px) |  |
| `level-39` | `--level-39` (spacing) | `--padding-level-39`, `--gap-level-39`, `--space-level-39`, `--margin-level-39` | `p-level-39`, `gap-level-39`, `space-y-level-39`, `m-level-39` | `scale/3400` (272px) |  |
| `level-40` | `--level-40` (spacing) | `--padding-level-40`, `--gap-level-40`, `--space-level-40`, `--margin-level-40` | `p-level-40`, `gap-level-40`, `space-y-level-40`, `m-level-40` | `scale/3500` (280px) |  |
| `level-41` | `--level-41` (spacing) | `--padding-level-41`, `--gap-level-41`, `--space-level-41`, `--margin-level-41` | `p-level-41`, `gap-level-41`, `space-y-level-41`, `m-level-41` | `scale/3600` (288px) |  |
| `level-42` | `--level-42` (spacing) | `--padding-level-42`, `--gap-level-42`, `--space-level-42`, `--margin-level-42` | `p-level-42`, `gap-level-42`, `space-y-level-42`, `m-level-42` | `scale/3700` (296px) |  |
| `level-43` | `--level-43` (spacing) | `--padding-level-43`, `--gap-level-43`, `--space-level-43`, `--margin-level-43` | `p-level-43`, `gap-level-43`, `space-y-level-43`, `m-level-43` | `scale/3800` (304px) |  |
| `level-44` | `--level-44` (spacing) | `--padding-level-44`, `--gap-level-44`, `--space-level-44`, `--margin-level-44` | `p-level-44`, `gap-level-44`, `space-y-level-44`, `m-level-44` | `scale/3900` (312px) |  |
| `level-45` | `--level-45` (spacing) | `--padding-level-45`, `--gap-level-45`, `--space-level-45`, `--margin-level-45` | `p-level-45`, `gap-level-45`, `space-y-level-45`, `m-level-45` | `scale/4000` (320px) |  |
| `level-46` | `--level-46` (spacing) | `--padding-level-46`, `--gap-level-46`, `--space-level-46`, `--margin-level-46` | `p-level-46`, `gap-level-46`, `space-y-level-46`, `m-level-46` | `scale/4100` (328px) |  |
| `level-47` | `--level-47` (spacing) | `--padding-level-47`, `--gap-level-47`, `--space-level-47`, `--margin-level-47` | `p-level-47`, `gap-level-47`, `space-y-level-47`, `m-level-47` | `scale/4200` (336px) |  |
| `level-48` | `--level-48` (spacing) | `--padding-level-48`, `--gap-level-48`, `--space-level-48`, `--margin-level-48` | `p-level-48`, `gap-level-48`, `space-y-level-48`, `m-level-48` | `scale/4300` (344px) |  |
| `level-49` | `--level-49` (spacing) | `--padding-level-49`, `--gap-level-49`, `--space-level-49`, `--margin-level-49` | `p-level-49`, `gap-level-49`, `space-y-level-49`, `m-level-49` | `scale/4400` (352px) |  |
| `level-50` | `--level-50` (spacing) | `--padding-level-50`, `--gap-level-50`, `--space-level-50`, `--margin-level-50` | `p-level-50`, `gap-level-50`, `space-y-level-50`, `m-level-50` | `scale/4500` (360px) |  |
| `level-51` | `--level-51` (spacing) | `--padding-level-51`, `--gap-level-51`, `--space-level-51`, `--margin-level-51` | `p-level-51`, `gap-level-51`, `space-y-level-51`, `m-level-51` | `scale/4600` (368px) |  |
| `level-52` | `--level-52` (spacing) | `--padding-level-52`, `--gap-level-52`, `--space-level-52`, `--margin-level-52` | `p-level-52`, `gap-level-52`, `space-y-level-52`, `m-level-52` | `scale/4700` (376px) |  |
| `level-53` | `--level-53` (spacing) | `--padding-level-53`, `--gap-level-53`, `--space-level-53`, `--margin-level-53` | `p-level-53`, `gap-level-53`, `space-y-level-53`, `m-level-53` | `scale/4800` (384px) |  |
| `level-54` | `--level-54` (spacing) | `--padding-level-54`, `--gap-level-54`, `--space-level-54`, `--margin-level-54` | `p-level-54`, `gap-level-54`, `space-y-level-54`, `m-level-54` | `scale/4900` (392px) |  |
| `level-55` | `--level-55` (spacing) | `--padding-level-55`, `--gap-level-55`, `--space-level-55`, `--margin-level-55` | `p-level-55`, `gap-level-55`, `space-y-level-55`, `m-level-55` | `scale/5000` (400px) |  |
| `level-56` | `--level-56` (spacing) | `--padding-level-56`, `--gap-level-56`, `--space-level-56`, `--margin-level-56` | `p-level-56`, `gap-level-56`, `space-y-level-56`, `m-level-56` | `scale/5100` (408px) |  |
| `level-57` | `--level-57` (spacing) | `--padding-level-57`, `--gap-level-57`, `--space-level-57`, `--margin-level-57` | `p-level-57`, `gap-level-57`, `space-y-level-57`, `m-level-57` | `scale/5200` (416px) |  |
| `level-58` | `--level-58` (spacing) | `--padding-level-58`, `--gap-level-58`, `--space-level-58`, `--margin-level-58` | `p-level-58`, `gap-level-58`, `space-y-level-58`, `m-level-58` | `scale/5300` (424px) |  |
| `level-59` | `--level-59` (spacing) | `--padding-level-59`, `--gap-level-59`, `--space-level-59`, `--margin-level-59` | `p-level-59`, `gap-level-59`, `space-y-level-59`, `m-level-59` | `scale/5400` (432px) |  |
| `level-60` | `--level-60` (spacing) | `--padding-level-60`, `--gap-level-60`, `--space-level-60`, `--margin-level-60` | `p-level-60`, `gap-level-60`, `space-y-level-60`, `m-level-60` | `scale/5500` (440px) |  |
| `level-61` | `--level-61` (spacing) | `--padding-level-61`, `--gap-level-61`, `--space-level-61`, `--margin-level-61` | `p-level-61`, `gap-level-61`, `space-y-level-61`, `m-level-61` | `scale/5600` (448px) |  |
| `level-62` | `--level-62` (spacing) | `--padding-level-62`, `--gap-level-62`, `--space-level-62`, `--margin-level-62` | `p-level-62`, `gap-level-62`, `space-y-level-62`, `m-level-62` | `scale/5700` (456px) |  |
| `level-63` | `--level-63` (spacing) | `--padding-level-63`, `--gap-level-63`, `--space-level-63`, `--margin-level-63` | `p-level-63`, `gap-level-63`, `space-y-level-63`, `m-level-63` | `scale/5800` (464px) |  |
| `level-64` | `--level-64` (spacing) | `--padding-level-64`, `--gap-level-64`, `--space-level-64`, `--margin-level-64` | `p-level-64`, `gap-level-64`, `space-y-level-64`, `m-level-64` | `scale/5900` (472px) |  |
| `level-65` | `--level-65` (spacing) | `--padding-level-65`, `--gap-level-65`, `--space-level-65`, `--margin-level-65` | `p-level-65`, `gap-level-65`, `space-y-level-65`, `m-level-65` | `scale/6000` (480px) |  |
| `level-66` | `--level-66` (spacing) | `--padding-level-66`, `--gap-level-66`, `--space-level-66`, `--margin-level-66` | `p-level-66`, `gap-level-66`, `space-y-level-66`, `m-level-66` | `scale/6100` (488px) |  |
| `level-67` | `--level-67` (spacing) | `--padding-level-67`, `--gap-level-67`, `--space-level-67`, `--margin-level-67` | `p-level-67`, `gap-level-67`, `space-y-level-67`, `m-level-67` | `scale/6200` (496px) |  |
| `level-68` | `--level-68` (spacing) | `--padding-level-68`, `--gap-level-68`, `--space-level-68`, `--margin-level-68` | `p-level-68`, `gap-level-68`, `space-y-level-68`, `m-level-68` | `scale/6300` (504px) |  |
| `level-69` | `--level-69` (spacing) | `--padding-level-69`, `--gap-level-69`, `--space-level-69`, `--margin-level-69` | `p-level-69`, `gap-level-69`, `space-y-level-69`, `m-level-69` | `scale/6400` (512px) |  |
| `level-70` | `--level-70` (spacing) | `--padding-level-70`, `--gap-level-70`, `--space-level-70`, `--margin-level-70` | `p-level-70`, `gap-level-70`, `space-y-level-70`, `m-level-70` | `scale/6500` (520px) |  |
| `level-71` | `--level-71` (spacing) | `--padding-level-71`, `--gap-level-71`, `--space-level-71`, `--margin-level-71` | `p-level-71`, `gap-level-71`, `space-y-level-71`, `m-level-71` | `scale/6600` (528px) |  |
| `level-72` | `--level-72` (spacing) | `--padding-level-72`, `--gap-level-72`, `--space-level-72`, `--margin-level-72` | `p-level-72`, `gap-level-72`, `space-y-level-72`, `m-level-72` | `scale/6700` (536px) |  |
| `level-73` | `--level-73` (spacing) | `--padding-level-73`, `--gap-level-73`, `--space-level-73`, `--margin-level-73` | `p-level-73`, `gap-level-73`, `space-y-level-73`, `m-level-73` | `scale/6800` (544px) |  |
| `level-74` | `--level-74` (spacing) | `--padding-level-74`, `--gap-level-74`, `--space-level-74`, `--margin-level-74` | `p-level-74`, `gap-level-74`, `space-y-level-74`, `m-level-74` | `scale/6900` (552px) |  |
| `level-75` | `--level-75` (spacing) | `--padding-level-75`, `--gap-level-75`, `--space-level-75`, `--margin-level-75` | `p-level-75`, `gap-level-75`, `space-y-level-75`, `m-level-75` | `scale/7000` (560px) |  |
| `level-76` | `--level-76` (spacing) | `--padding-level-76`, `--gap-level-76`, `--space-level-76`, `--margin-level-76` | `p-level-76`, `gap-level-76`, `space-y-level-76`, `m-level-76` | `scale/7100` (568px) |  |
| `level-77` | `--level-77` (spacing) | `--padding-level-77`, `--gap-level-77`, `--space-level-77`, `--margin-level-77` | `p-level-77`, `gap-level-77`, `space-y-level-77`, `m-level-77` | `scale/7200` (576px) |  |
| `level-78` | `--level-78` (spacing) | `--padding-level-78`, `--gap-level-78`, `--space-level-78`, `--margin-level-78` | `p-level-78`, `gap-level-78`, `space-y-level-78`, `m-level-78` | `scale/7300` (584px) |  |
| `level-79` | `--level-79` (spacing) | `--padding-level-79`, `--gap-level-79`, `--space-level-79`, `--margin-level-79` | `p-level-79`, `gap-level-79`, `space-y-level-79`, `m-level-79` | `scale/7400` (592px) |  |
| `level-80` | `--level-80` (spacing) | `--padding-level-80`, `--gap-level-80`, `--space-level-80`, `--margin-level-80` | `p-level-80`, `gap-level-80`, `space-y-level-80`, `m-level-80` | `scale/7500` (600px) |  |
| `level-81` | `--level-81` (spacing) | `--padding-level-81`, `--gap-level-81`, `--space-level-81`, `--margin-level-81` | `p-level-81`, `gap-level-81`, `space-y-level-81`, `m-level-81` | `scale/7600` (608px) |  |
| `level-82` | `--level-82` (spacing) | `--padding-level-82`, `--gap-level-82`, `--space-level-82`, `--margin-level-82` | `p-level-82`, `gap-level-82`, `space-y-level-82`, `m-level-82` | `scale/7700` (616px) |  |
| `level-83` | `--level-83` (spacing) | `--padding-level-83`, `--gap-level-83`, `--space-level-83`, `--margin-level-83` | `p-level-83`, `gap-level-83`, `space-y-level-83`, `m-level-83` | `scale/7800` (624px) |  |
| `level-84` | `--level-84` (spacing) | `--padding-level-84`, `--gap-level-84`, `--space-level-84`, `--margin-level-84` | `p-level-84`, `gap-level-84`, `space-y-level-84`, `m-level-84` | `scale/7900` (632px) |  |
| `level-85` | `--level-85` (spacing) | `--padding-level-85`, `--gap-level-85`, `--space-level-85`, `--margin-level-85` | `p-level-85`, `gap-level-85`, `space-y-level-85`, `m-level-85` | `scale/8000` (640px) |  |

## Semánticos · dimensión (187)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `size-1` | `--size-1` (spacing) | `--width-size-1`, `--min-width-size-1`, `--max-width-size-1`, `--height-size-1`, `--min-height-size-1`, `--max-height-size-1`, `--size-size-1` | `w-size-1`, `min-w-size-1`, `max-w-size-1`, `h-size-1`, `min-h-size-1`, `max-h-size-1`, `size-size-1` | `scale/0` (1px) |  |
| `size-2` | `--size-2` (spacing) | `--width-size-2`, `--min-width-size-2`, `--max-width-size-2`, `--height-size-2`, `--min-height-size-2`, `--max-height-size-2`, `--size-size-2` | `w-size-2`, `min-w-size-2`, `max-w-size-2`, `h-size-2`, `min-h-size-2`, `max-h-size-2`, `size-size-2` | `scale/25` (2px) |  |
| `size-3` | `--size-3` (spacing) | `--width-size-3`, `--min-width-size-3`, `--max-width-size-3`, `--height-size-3`, `--min-height-size-3`, `--max-height-size-3`, `--size-size-3` | `w-size-3`, `min-w-size-3`, `max-w-size-3`, `h-size-3`, `min-h-size-3`, `max-h-size-3`, `size-size-3` | `scale/50` (4px) |  |
| `size-4` | `--size-4` (spacing) | `--width-size-4`, `--min-width-size-4`, `--max-width-size-4`, `--height-size-4`, `--min-height-size-4`, `--max-height-size-4`, `--size-size-4` | `w-size-4`, `min-w-size-4`, `max-w-size-4`, `h-size-4`, `min-h-size-4`, `max-h-size-4`, `size-size-4` | `scale/100` (8px) |  |
| `size-5` | `--size-5` (spacing) | `--width-size-5`, `--min-width-size-5`, `--max-width-size-5`, `--height-size-5`, `--min-height-size-5`, `--max-height-size-5`, `--size-size-5` | `w-size-5`, `min-w-size-5`, `max-w-size-5`, `h-size-5`, `min-h-size-5`, `max-h-size-5`, `size-size-5` | `scale/150` (12px) |  |
| `size-6` | `--size-6` (spacing) | `--width-size-6`, `--min-width-size-6`, `--max-width-size-6`, `--height-size-6`, `--min-height-size-6`, `--max-height-size-6`, `--size-size-6` | `w-size-6`, `min-w-size-6`, `max-w-size-6`, `h-size-6`, `min-h-size-6`, `max-h-size-6`, `size-size-6` | `scale/200` (16px) |  |
| `size-7` | `--size-7` (spacing) | `--width-size-7`, `--min-width-size-7`, `--max-width-size-7`, `--height-size-7`, `--min-height-size-7`, `--max-height-size-7`, `--size-size-7` | `w-size-7`, `min-w-size-7`, `max-w-size-7`, `h-size-7`, `min-h-size-7`, `max-h-size-7`, `size-size-7` | `scale/250` (20px) |  |
| `size-8` | `--size-8` (spacing) | `--width-size-8`, `--min-width-size-8`, `--max-width-size-8`, `--height-size-8`, `--min-height-size-8`, `--max-height-size-8`, `--size-size-8` | `w-size-8`, `min-w-size-8`, `max-w-size-8`, `h-size-8`, `min-h-size-8`, `max-h-size-8`, `size-size-8` | `scale/300` (24px) |  |
| `size-9` | `--size-9` (spacing) | `--width-size-9`, `--min-width-size-9`, `--max-width-size-9`, `--height-size-9`, `--min-height-size-9`, `--max-height-size-9`, `--size-size-9` | `w-size-9`, `min-w-size-9`, `max-w-size-9`, `h-size-9`, `min-h-size-9`, `max-h-size-9`, `size-size-9` | `scale/400` (32px) |  |
| `size-10` | `--size-10` (spacing) | `--width-size-10`, `--min-width-size-10`, `--max-width-size-10`, `--height-size-10`, `--min-height-size-10`, `--max-height-size-10`, `--size-size-10` | `w-size-10`, `min-w-size-10`, `max-w-size-10`, `h-size-10`, `min-h-size-10`, `max-h-size-10`, `size-size-10` | `scale/450` (36px) |  |
| `size-11` | `--size-11` (spacing) | `--width-size-11`, `--min-width-size-11`, `--max-width-size-11`, `--height-size-11`, `--min-height-size-11`, `--max-height-size-11`, `--size-size-11` | `w-size-11`, `min-w-size-11`, `max-w-size-11`, `h-size-11`, `min-h-size-11`, `max-h-size-11`, `size-size-11` | `scale/500` (40px) |  |
| `size-12` | `--size-12` (spacing) | `--width-size-12`, `--min-width-size-12`, `--max-width-size-12`, `--height-size-12`, `--min-height-size-12`, `--max-height-size-12`, `--size-size-12` | `w-size-12`, `min-w-size-12`, `max-w-size-12`, `h-size-12`, `min-h-size-12`, `max-h-size-12`, `size-size-12` | `scale/550` (44px) |  |
| `size-13` | `--size-13` (spacing) | `--width-size-13`, `--min-width-size-13`, `--max-width-size-13`, `--height-size-13`, `--min-height-size-13`, `--max-height-size-13`, `--size-size-13` | `w-size-13`, `min-w-size-13`, `max-w-size-13`, `h-size-13`, `min-h-size-13`, `max-h-size-13`, `size-size-13` | `scale/600` (48px) |  |
| `size-14` | `--size-14` (spacing) | `--width-size-14`, `--min-width-size-14`, `--max-width-size-14`, `--height-size-14`, `--min-height-size-14`, `--max-height-size-14`, `--size-size-14` | `w-size-14`, `min-w-size-14`, `max-w-size-14`, `h-size-14`, `min-h-size-14`, `max-h-size-14`, `size-size-14` | `scale/700` (56px) |  |
| `size-15` | `--size-15` (spacing) | `--width-size-15`, `--min-width-size-15`, `--max-width-size-15`, `--height-size-15`, `--min-height-size-15`, `--max-height-size-15`, `--size-size-15` | `w-size-15`, `min-w-size-15`, `max-w-size-15`, `h-size-15`, `min-h-size-15`, `max-h-size-15`, `size-size-15` | `scale/800` (64px) |  |
| `size-16` | `--size-16` (spacing) | `--width-size-16`, `--min-width-size-16`, `--max-width-size-16`, `--height-size-16`, `--min-height-size-16`, `--max-height-size-16`, `--size-size-16` | `w-size-16`, `min-w-size-16`, `max-w-size-16`, `h-size-16`, `min-h-size-16`, `max-h-size-16`, `size-size-16` | `scale/900` (72px) |  |
| `size-17` | `--size-17` (spacing) | `--width-size-17`, `--min-width-size-17`, `--max-width-size-17`, `--height-size-17`, `--min-height-size-17`, `--max-height-size-17`, `--size-size-17` | `w-size-17`, `min-w-size-17`, `max-w-size-17`, `h-size-17`, `min-h-size-17`, `max-h-size-17`, `size-size-17` | `scale/1000` (80px) |  |
| `size-18` | `--size-18` (spacing) | `--width-size-18`, `--min-width-size-18`, `--max-width-size-18`, `--height-size-18`, `--min-height-size-18`, `--max-height-size-18`, `--size-size-18` | `w-size-18`, `min-w-size-18`, `max-w-size-18`, `h-size-18`, `min-h-size-18`, `max-h-size-18`, `size-size-18` | `scale/1100` (88px) |  |
| `size-19` | `--size-19` (spacing) | `--width-size-19`, `--min-width-size-19`, `--max-width-size-19`, `--height-size-19`, `--min-height-size-19`, `--max-height-size-19`, `--size-size-19` | `w-size-19`, `min-w-size-19`, `max-w-size-19`, `h-size-19`, `min-h-size-19`, `max-h-size-19`, `size-size-19` | `scale/1200` (96px) |  |
| `size-20` | `--size-20` (spacing) | `--width-size-20`, `--min-width-size-20`, `--max-width-size-20`, `--height-size-20`, `--min-height-size-20`, `--max-height-size-20`, `--size-size-20` | `w-size-20`, `min-w-size-20`, `max-w-size-20`, `h-size-20`, `min-h-size-20`, `max-h-size-20`, `size-size-20` | `scale/1300` (104px) |  |
| `size-21` | `--size-21` (spacing) | `--width-size-21`, `--min-width-size-21`, `--max-width-size-21`, `--height-size-21`, `--min-height-size-21`, `--max-height-size-21`, `--size-size-21` | `w-size-21`, `min-w-size-21`, `max-w-size-21`, `h-size-21`, `min-h-size-21`, `max-h-size-21`, `size-size-21` | `scale/1400` (112px) |  |
| `size-22` | `--size-22` (spacing) | `--width-size-22`, `--min-width-size-22`, `--max-width-size-22`, `--height-size-22`, `--min-height-size-22`, `--max-height-size-22`, `--size-size-22` | `w-size-22`, `min-w-size-22`, `max-w-size-22`, `h-size-22`, `min-h-size-22`, `max-h-size-22`, `size-size-22` | `scale/1500` (120px) |  |
| `size-23` | `--size-23` (spacing) | `--width-size-23`, `--min-width-size-23`, `--max-width-size-23`, `--height-size-23`, `--min-height-size-23`, `--max-height-size-23`, `--size-size-23` | `w-size-23`, `min-w-size-23`, `max-w-size-23`, `h-size-23`, `min-h-size-23`, `max-h-size-23`, `size-size-23` | `scale/1600` (128px) |  |
| `size-24` | `--size-24` (spacing) | `--width-size-24`, `--min-width-size-24`, `--max-width-size-24`, `--height-size-24`, `--min-height-size-24`, `--max-height-size-24`, `--size-size-24` | `w-size-24`, `min-w-size-24`, `max-w-size-24`, `h-size-24`, `min-h-size-24`, `max-h-size-24`, `size-size-24` | `scale/1700` (136px) |  |
| `size-25` | `--size-25` (spacing) | `--width-size-25`, `--min-width-size-25`, `--max-width-size-25`, `--height-size-25`, `--min-height-size-25`, `--max-height-size-25`, `--size-size-25` | `w-size-25`, `min-w-size-25`, `max-w-size-25`, `h-size-25`, `min-h-size-25`, `max-h-size-25`, `size-size-25` | `scale/1800` (144px) |  |
| `size-26` | `--size-26` (spacing) | `--width-size-26`, `--min-width-size-26`, `--max-width-size-26`, `--height-size-26`, `--min-height-size-26`, `--max-height-size-26`, `--size-size-26` | `w-size-26`, `min-w-size-26`, `max-w-size-26`, `h-size-26`, `min-h-size-26`, `max-h-size-26`, `size-size-26` | `scale/1900` (152px) |  |
| `size-27` | `--size-27` (spacing) | `--width-size-27`, `--min-width-size-27`, `--max-width-size-27`, `--height-size-27`, `--min-height-size-27`, `--max-height-size-27`, `--size-size-27` | `w-size-27`, `min-w-size-27`, `max-w-size-27`, `h-size-27`, `min-h-size-27`, `max-h-size-27`, `size-size-27` | `scale/2000` (160px) |  |
| `size-28` | `--size-28` (spacing) | `--width-size-28`, `--min-width-size-28`, `--max-width-size-28`, `--height-size-28`, `--min-height-size-28`, `--max-height-size-28`, `--size-size-28` | `w-size-28`, `min-w-size-28`, `max-w-size-28`, `h-size-28`, `min-h-size-28`, `max-h-size-28`, `size-size-28` | `scale/2100` (168px) |  |
| `size-29` | `--size-29` (spacing) | `--width-size-29`, `--min-width-size-29`, `--max-width-size-29`, `--height-size-29`, `--min-height-size-29`, `--max-height-size-29`, `--size-size-29` | `w-size-29`, `min-w-size-29`, `max-w-size-29`, `h-size-29`, `min-h-size-29`, `max-h-size-29`, `size-size-29` | `scale/2200` (176px) |  |
| `size-30` | `--size-30` (spacing) | `--width-size-30`, `--min-width-size-30`, `--max-width-size-30`, `--height-size-30`, `--min-height-size-30`, `--max-height-size-30`, `--size-size-30` | `w-size-30`, `min-w-size-30`, `max-w-size-30`, `h-size-30`, `min-h-size-30`, `max-h-size-30`, `size-size-30` | `scale/2300` (184px) |  |
| `size-31` | `--size-31` (spacing) | `--width-size-31`, `--min-width-size-31`, `--max-width-size-31`, `--height-size-31`, `--min-height-size-31`, `--max-height-size-31`, `--size-size-31` | `w-size-31`, `min-w-size-31`, `max-w-size-31`, `h-size-31`, `min-h-size-31`, `max-h-size-31`, `size-size-31` | `scale/2400` (192px) |  |
| `size-32` | `--size-32` (spacing) | `--width-size-32`, `--min-width-size-32`, `--max-width-size-32`, `--height-size-32`, `--min-height-size-32`, `--max-height-size-32`, `--size-size-32` | `w-size-32`, `min-w-size-32`, `max-w-size-32`, `h-size-32`, `min-h-size-32`, `max-h-size-32`, `size-size-32` | `scale/2500` (200px) |  |
| `size-33` | `--size-33` (spacing) | `--width-size-33`, `--min-width-size-33`, `--max-width-size-33`, `--height-size-33`, `--min-height-size-33`, `--max-height-size-33`, `--size-size-33` | `w-size-33`, `min-w-size-33`, `max-w-size-33`, `h-size-33`, `min-h-size-33`, `max-h-size-33`, `size-size-33` | `scale/2600` (208px) |  |
| `size-34` | `--size-34` (spacing) | `--width-size-34`, `--min-width-size-34`, `--max-width-size-34`, `--height-size-34`, `--min-height-size-34`, `--max-height-size-34`, `--size-size-34` | `w-size-34`, `min-w-size-34`, `max-w-size-34`, `h-size-34`, `min-h-size-34`, `max-h-size-34`, `size-size-34` | `scale/2700` (216px) |  |
| `size-35` | `--size-35` (spacing) | `--width-size-35`, `--min-width-size-35`, `--max-width-size-35`, `--height-size-35`, `--min-height-size-35`, `--max-height-size-35`, `--size-size-35` | `w-size-35`, `min-w-size-35`, `max-w-size-35`, `h-size-35`, `min-h-size-35`, `max-h-size-35`, `size-size-35` | `scale/2800` (224px) |  |
| `size-36` | `--size-36` (spacing) | `--width-size-36`, `--min-width-size-36`, `--max-width-size-36`, `--height-size-36`, `--min-height-size-36`, `--max-height-size-36`, `--size-size-36` | `w-size-36`, `min-w-size-36`, `max-w-size-36`, `h-size-36`, `min-h-size-36`, `max-h-size-36`, `size-size-36` | `scale/2900` (232px) |  |
| `size-37` | `--size-37` (spacing) | `--width-size-37`, `--min-width-size-37`, `--max-width-size-37`, `--height-size-37`, `--min-height-size-37`, `--max-height-size-37`, `--size-size-37` | `w-size-37`, `min-w-size-37`, `max-w-size-37`, `h-size-37`, `min-h-size-37`, `max-h-size-37`, `size-size-37` | `scale/3000` (240px) |  |
| `size-38` | `--size-38` (spacing) | `--width-size-38`, `--min-width-size-38`, `--max-width-size-38`, `--height-size-38`, `--min-height-size-38`, `--max-height-size-38`, `--size-size-38` | `w-size-38`, `min-w-size-38`, `max-w-size-38`, `h-size-38`, `min-h-size-38`, `max-h-size-38`, `size-size-38` | `scale/3100` (248px) |  |
| `size-39` | `--size-39` (spacing) | `--width-size-39`, `--min-width-size-39`, `--max-width-size-39`, `--height-size-39`, `--min-height-size-39`, `--max-height-size-39`, `--size-size-39` | `w-size-39`, `min-w-size-39`, `max-w-size-39`, `h-size-39`, `min-h-size-39`, `max-h-size-39`, `size-size-39` | `scale/3200` (256px) |  |
| `size-40` | `--size-40` (spacing) | `--width-size-40`, `--min-width-size-40`, `--max-width-size-40`, `--height-size-40`, `--min-height-size-40`, `--max-height-size-40`, `--size-size-40` | `w-size-40`, `min-w-size-40`, `max-w-size-40`, `h-size-40`, `min-h-size-40`, `max-h-size-40`, `size-size-40` | `scale/3300` (264px) |  |
| `size-41` | `--size-41` (spacing) | `--width-size-41`, `--min-width-size-41`, `--max-width-size-41`, `--height-size-41`, `--min-height-size-41`, `--max-height-size-41`, `--size-size-41` | `w-size-41`, `min-w-size-41`, `max-w-size-41`, `h-size-41`, `min-h-size-41`, `max-h-size-41`, `size-size-41` | `scale/3400` (272px) |  |
| `size-42` | `--size-42` (spacing) | `--width-size-42`, `--min-width-size-42`, `--max-width-size-42`, `--height-size-42`, `--min-height-size-42`, `--max-height-size-42`, `--size-size-42` | `w-size-42`, `min-w-size-42`, `max-w-size-42`, `h-size-42`, `min-h-size-42`, `max-h-size-42`, `size-size-42` | `scale/3500` (280px) |  |
| `size-43` | `--size-43` (spacing) | `--width-size-43`, `--min-width-size-43`, `--max-width-size-43`, `--height-size-43`, `--min-height-size-43`, `--max-height-size-43`, `--size-size-43` | `w-size-43`, `min-w-size-43`, `max-w-size-43`, `h-size-43`, `min-h-size-43`, `max-h-size-43`, `size-size-43` | `scale/3600` (288px) |  |
| `size-44` | `--size-44` (spacing) | `--width-size-44`, `--min-width-size-44`, `--max-width-size-44`, `--height-size-44`, `--min-height-size-44`, `--max-height-size-44`, `--size-size-44` | `w-size-44`, `min-w-size-44`, `max-w-size-44`, `h-size-44`, `min-h-size-44`, `max-h-size-44`, `size-size-44` | `scale/3700` (296px) |  |
| `size-45` | `--size-45` (spacing) | `--width-size-45`, `--min-width-size-45`, `--max-width-size-45`, `--height-size-45`, `--min-height-size-45`, `--max-height-size-45`, `--size-size-45` | `w-size-45`, `min-w-size-45`, `max-w-size-45`, `h-size-45`, `min-h-size-45`, `max-h-size-45`, `size-size-45` | `scale/3800` (304px) |  |
| `size-46` | `--size-46` (spacing) | `--width-size-46`, `--min-width-size-46`, `--max-width-size-46`, `--height-size-46`, `--min-height-size-46`, `--max-height-size-46`, `--size-size-46` | `w-size-46`, `min-w-size-46`, `max-w-size-46`, `h-size-46`, `min-h-size-46`, `max-h-size-46`, `size-size-46` | `scale/3900` (312px) |  |
| `size-47` | `--size-47` (spacing) | `--width-size-47`, `--min-width-size-47`, `--max-width-size-47`, `--height-size-47`, `--min-height-size-47`, `--max-height-size-47`, `--size-size-47` | `w-size-47`, `min-w-size-47`, `max-w-size-47`, `h-size-47`, `min-h-size-47`, `max-h-size-47`, `size-size-47` | `scale/4000` (320px) |  |
| `size-48` | `--size-48` (spacing) | `--width-size-48`, `--min-width-size-48`, `--max-width-size-48`, `--height-size-48`, `--min-height-size-48`, `--max-height-size-48`, `--size-size-48` | `w-size-48`, `min-w-size-48`, `max-w-size-48`, `h-size-48`, `min-h-size-48`, `max-h-size-48`, `size-size-48` | `scale/4100` (328px) |  |
| `size-49` | `--size-49` (spacing) | `--width-size-49`, `--min-width-size-49`, `--max-width-size-49`, `--height-size-49`, `--min-height-size-49`, `--max-height-size-49`, `--size-size-49` | `w-size-49`, `min-w-size-49`, `max-w-size-49`, `h-size-49`, `min-h-size-49`, `max-h-size-49`, `size-size-49` | `scale/4200` (336px) |  |
| `size-50` | `--size-50` (spacing) | `--width-size-50`, `--min-width-size-50`, `--max-width-size-50`, `--height-size-50`, `--min-height-size-50`, `--max-height-size-50`, `--size-size-50` | `w-size-50`, `min-w-size-50`, `max-w-size-50`, `h-size-50`, `min-h-size-50`, `max-h-size-50`, `size-size-50` | `scale/4300` (344px) |  |
| `size-51` | `--size-51` (spacing) | `--width-size-51`, `--min-width-size-51`, `--max-width-size-51`, `--height-size-51`, `--min-height-size-51`, `--max-height-size-51`, `--size-size-51` | `w-size-51`, `min-w-size-51`, `max-w-size-51`, `h-size-51`, `min-h-size-51`, `max-h-size-51`, `size-size-51` | `scale/4400` (352px) |  |
| `size-52` | `--size-52` (spacing) | `--width-size-52`, `--min-width-size-52`, `--max-width-size-52`, `--height-size-52`, `--min-height-size-52`, `--max-height-size-52`, `--size-size-52` | `w-size-52`, `min-w-size-52`, `max-w-size-52`, `h-size-52`, `min-h-size-52`, `max-h-size-52`, `size-size-52` | `scale/4500` (360px) |  |
| `size-53` | `--size-53` (spacing) | `--width-size-53`, `--min-width-size-53`, `--max-width-size-53`, `--height-size-53`, `--min-height-size-53`, `--max-height-size-53`, `--size-size-53` | `w-size-53`, `min-w-size-53`, `max-w-size-53`, `h-size-53`, `min-h-size-53`, `max-h-size-53`, `size-size-53` | `scale/4600` (368px) |  |
| `size-54` | `--size-54` (spacing) | `--width-size-54`, `--min-width-size-54`, `--max-width-size-54`, `--height-size-54`, `--min-height-size-54`, `--max-height-size-54`, `--size-size-54` | `w-size-54`, `min-w-size-54`, `max-w-size-54`, `h-size-54`, `min-h-size-54`, `max-h-size-54`, `size-size-54` | `scale/4700` (376px) |  |
| `size-55` | `--size-55` (spacing) | `--width-size-55`, `--min-width-size-55`, `--max-width-size-55`, `--height-size-55`, `--min-height-size-55`, `--max-height-size-55`, `--size-size-55` | `w-size-55`, `min-w-size-55`, `max-w-size-55`, `h-size-55`, `min-h-size-55`, `max-h-size-55`, `size-size-55` | `scale/4800` (384px) |  |
| `size-56` | `--size-56` (spacing) | `--width-size-56`, `--min-width-size-56`, `--max-width-size-56`, `--height-size-56`, `--min-height-size-56`, `--max-height-size-56`, `--size-size-56` | `w-size-56`, `min-w-size-56`, `max-w-size-56`, `h-size-56`, `min-h-size-56`, `max-h-size-56`, `size-size-56` | `scale/4900` (392px) |  |
| `size-57` | `--size-57` (spacing) | `--width-size-57`, `--min-width-size-57`, `--max-width-size-57`, `--height-size-57`, `--min-height-size-57`, `--max-height-size-57`, `--size-size-57` | `w-size-57`, `min-w-size-57`, `max-w-size-57`, `h-size-57`, `min-h-size-57`, `max-h-size-57`, `size-size-57` | `scale/5000` (400px) |  |
| `size-58` | `--size-58` (spacing) | `--width-size-58`, `--min-width-size-58`, `--max-width-size-58`, `--height-size-58`, `--min-height-size-58`, `--max-height-size-58`, `--size-size-58` | `w-size-58`, `min-w-size-58`, `max-w-size-58`, `h-size-58`, `min-h-size-58`, `max-h-size-58`, `size-size-58` | `scale/5100` (408px) |  |
| `size-59` | `--size-59` (spacing) | `--width-size-59`, `--min-width-size-59`, `--max-width-size-59`, `--height-size-59`, `--min-height-size-59`, `--max-height-size-59`, `--size-size-59` | `w-size-59`, `min-w-size-59`, `max-w-size-59`, `h-size-59`, `min-h-size-59`, `max-h-size-59`, `size-size-59` | `scale/5200` (416px) |  |
| `size-60` | `--size-60` (spacing) | `--width-size-60`, `--min-width-size-60`, `--max-width-size-60`, `--height-size-60`, `--min-height-size-60`, `--max-height-size-60`, `--size-size-60` | `w-size-60`, `min-w-size-60`, `max-w-size-60`, `h-size-60`, `min-h-size-60`, `max-h-size-60`, `size-size-60` | `scale/5300` (424px) |  |
| `size-61` | `--size-61` (spacing) | `--width-size-61`, `--min-width-size-61`, `--max-width-size-61`, `--height-size-61`, `--min-height-size-61`, `--max-height-size-61`, `--size-size-61` | `w-size-61`, `min-w-size-61`, `max-w-size-61`, `h-size-61`, `min-h-size-61`, `max-h-size-61`, `size-size-61` | `scale/5400` (432px) |  |
| `size-62` | `--size-62` (spacing) | `--width-size-62`, `--min-width-size-62`, `--max-width-size-62`, `--height-size-62`, `--min-height-size-62`, `--max-height-size-62`, `--size-size-62` | `w-size-62`, `min-w-size-62`, `max-w-size-62`, `h-size-62`, `min-h-size-62`, `max-h-size-62`, `size-size-62` | `scale/5500` (440px) |  |
| `size-63` | `--size-63` (spacing) | `--width-size-63`, `--min-width-size-63`, `--max-width-size-63`, `--height-size-63`, `--min-height-size-63`, `--max-height-size-63`, `--size-size-63` | `w-size-63`, `min-w-size-63`, `max-w-size-63`, `h-size-63`, `min-h-size-63`, `max-h-size-63`, `size-size-63` | `scale/5600` (448px) |  |
| `size-64` | `--size-64` (spacing) | `--width-size-64`, `--min-width-size-64`, `--max-width-size-64`, `--height-size-64`, `--min-height-size-64`, `--max-height-size-64`, `--size-size-64` | `w-size-64`, `min-w-size-64`, `max-w-size-64`, `h-size-64`, `min-h-size-64`, `max-h-size-64`, `size-size-64` | `scale/5700` (456px) |  |
| `size-65` | `--size-65` (spacing) | `--width-size-65`, `--min-width-size-65`, `--max-width-size-65`, `--height-size-65`, `--min-height-size-65`, `--max-height-size-65`, `--size-size-65` | `w-size-65`, `min-w-size-65`, `max-w-size-65`, `h-size-65`, `min-h-size-65`, `max-h-size-65`, `size-size-65` | `scale/5800` (464px) |  |
| `size-66` | `--size-66` (spacing) | `--width-size-66`, `--min-width-size-66`, `--max-width-size-66`, `--height-size-66`, `--min-height-size-66`, `--max-height-size-66`, `--size-size-66` | `w-size-66`, `min-w-size-66`, `max-w-size-66`, `h-size-66`, `min-h-size-66`, `max-h-size-66`, `size-size-66` | `scale/5900` (472px) |  |
| `size-67` | `--size-67` (spacing) | `--width-size-67`, `--min-width-size-67`, `--max-width-size-67`, `--height-size-67`, `--min-height-size-67`, `--max-height-size-67`, `--size-size-67` | `w-size-67`, `min-w-size-67`, `max-w-size-67`, `h-size-67`, `min-h-size-67`, `max-h-size-67`, `size-size-67` | `scale/6000` (480px) |  |
| `size-68` | `--size-68` (spacing) | `--width-size-68`, `--min-width-size-68`, `--max-width-size-68`, `--height-size-68`, `--min-height-size-68`, `--max-height-size-68`, `--size-size-68` | `w-size-68`, `min-w-size-68`, `max-w-size-68`, `h-size-68`, `min-h-size-68`, `max-h-size-68`, `size-size-68` | `scale/6100` (488px) |  |
| `size-69` | `--size-69` (spacing) | `--width-size-69`, `--min-width-size-69`, `--max-width-size-69`, `--height-size-69`, `--min-height-size-69`, `--max-height-size-69`, `--size-size-69` | `w-size-69`, `min-w-size-69`, `max-w-size-69`, `h-size-69`, `min-h-size-69`, `max-h-size-69`, `size-size-69` | `scale/6200` (496px) |  |
| `size-70` | `--size-70` (spacing) | `--width-size-70`, `--min-width-size-70`, `--max-width-size-70`, `--height-size-70`, `--min-height-size-70`, `--max-height-size-70`, `--size-size-70` | `w-size-70`, `min-w-size-70`, `max-w-size-70`, `h-size-70`, `min-h-size-70`, `max-h-size-70`, `size-size-70` | `scale/6300` (504px) |  |
| `size-71` | `--size-71` (spacing) | `--width-size-71`, `--min-width-size-71`, `--max-width-size-71`, `--height-size-71`, `--min-height-size-71`, `--max-height-size-71`, `--size-size-71` | `w-size-71`, `min-w-size-71`, `max-w-size-71`, `h-size-71`, `min-h-size-71`, `max-h-size-71`, `size-size-71` | `scale/6400` (512px) |  |
| `size-72` | `--size-72` (spacing) | `--width-size-72`, `--min-width-size-72`, `--max-width-size-72`, `--height-size-72`, `--min-height-size-72`, `--max-height-size-72`, `--size-size-72` | `w-size-72`, `min-w-size-72`, `max-w-size-72`, `h-size-72`, `min-h-size-72`, `max-h-size-72`, `size-size-72` | `scale/6500` (520px) |  |
| `size-73` | `--size-73` (spacing) | `--width-size-73`, `--min-width-size-73`, `--max-width-size-73`, `--height-size-73`, `--min-height-size-73`, `--max-height-size-73`, `--size-size-73` | `w-size-73`, `min-w-size-73`, `max-w-size-73`, `h-size-73`, `min-h-size-73`, `max-h-size-73`, `size-size-73` | `scale/6600` (528px) |  |
| `size-74` | `--size-74` (spacing) | `--width-size-74`, `--min-width-size-74`, `--max-width-size-74`, `--height-size-74`, `--min-height-size-74`, `--max-height-size-74`, `--size-size-74` | `w-size-74`, `min-w-size-74`, `max-w-size-74`, `h-size-74`, `min-h-size-74`, `max-h-size-74`, `size-size-74` | `scale/6700` (536px) |  |
| `size-75` | `--size-75` (spacing) | `--width-size-75`, `--min-width-size-75`, `--max-width-size-75`, `--height-size-75`, `--min-height-size-75`, `--max-height-size-75`, `--size-size-75` | `w-size-75`, `min-w-size-75`, `max-w-size-75`, `h-size-75`, `min-h-size-75`, `max-h-size-75`, `size-size-75` | `scale/6800` (544px) |  |
| `size-76` | `--size-76` (spacing) | `--width-size-76`, `--min-width-size-76`, `--max-width-size-76`, `--height-size-76`, `--min-height-size-76`, `--max-height-size-76`, `--size-size-76` | `w-size-76`, `min-w-size-76`, `max-w-size-76`, `h-size-76`, `min-h-size-76`, `max-h-size-76`, `size-size-76` | `scale/6900` (552px) |  |
| `size-77` | `--size-77` (spacing) | `--width-size-77`, `--min-width-size-77`, `--max-width-size-77`, `--height-size-77`, `--min-height-size-77`, `--max-height-size-77`, `--size-size-77` | `w-size-77`, `min-w-size-77`, `max-w-size-77`, `h-size-77`, `min-h-size-77`, `max-h-size-77`, `size-size-77` | `scale/7000` (560px) |  |
| `size-78` | `--size-78` (spacing) | `--width-size-78`, `--min-width-size-78`, `--max-width-size-78`, `--height-size-78`, `--min-height-size-78`, `--max-height-size-78`, `--size-size-78` | `w-size-78`, `min-w-size-78`, `max-w-size-78`, `h-size-78`, `min-h-size-78`, `max-h-size-78`, `size-size-78` | `scale/7100` (568px) |  |
| `size-79` | `--size-79` (spacing) | `--width-size-79`, `--min-width-size-79`, `--max-width-size-79`, `--height-size-79`, `--min-height-size-79`, `--max-height-size-79`, `--size-size-79` | `w-size-79`, `min-w-size-79`, `max-w-size-79`, `h-size-79`, `min-h-size-79`, `max-h-size-79`, `size-size-79` | `scale/7200` (576px) |  |
| `size-80` | `--size-80` (spacing) | `--width-size-80`, `--min-width-size-80`, `--max-width-size-80`, `--height-size-80`, `--min-height-size-80`, `--max-height-size-80`, `--size-size-80` | `w-size-80`, `min-w-size-80`, `max-w-size-80`, `h-size-80`, `min-h-size-80`, `max-h-size-80`, `size-size-80` | `scale/7300` (584px) |  |
| `size-81` | `--size-81` (spacing) | `--width-size-81`, `--min-width-size-81`, `--max-width-size-81`, `--height-size-81`, `--min-height-size-81`, `--max-height-size-81`, `--size-size-81` | `w-size-81`, `min-w-size-81`, `max-w-size-81`, `h-size-81`, `min-h-size-81`, `max-h-size-81`, `size-size-81` | `scale/7400` (592px) |  |
| `size-82` | `--size-82` (spacing) | `--width-size-82`, `--min-width-size-82`, `--max-width-size-82`, `--height-size-82`, `--min-height-size-82`, `--max-height-size-82`, `--size-size-82` | `w-size-82`, `min-w-size-82`, `max-w-size-82`, `h-size-82`, `min-h-size-82`, `max-h-size-82`, `size-size-82` | `scale/7500` (600px) |  |
| `size-83` | `--size-83` (spacing) | `--width-size-83`, `--min-width-size-83`, `--max-width-size-83`, `--height-size-83`, `--min-height-size-83`, `--max-height-size-83`, `--size-size-83` | `w-size-83`, `min-w-size-83`, `max-w-size-83`, `h-size-83`, `min-h-size-83`, `max-h-size-83`, `size-size-83` | `scale/7600` (608px) |  |
| `size-84` | `--size-84` (spacing) | `--width-size-84`, `--min-width-size-84`, `--max-width-size-84`, `--height-size-84`, `--min-height-size-84`, `--max-height-size-84`, `--size-size-84` | `w-size-84`, `min-w-size-84`, `max-w-size-84`, `h-size-84`, `min-h-size-84`, `max-h-size-84`, `size-size-84` | `scale/7700` (616px) |  |
| `size-85` | `--size-85` (spacing) | `--width-size-85`, `--min-width-size-85`, `--max-width-size-85`, `--height-size-85`, `--min-height-size-85`, `--max-height-size-85`, `--size-size-85` | `w-size-85`, `min-w-size-85`, `max-w-size-85`, `h-size-85`, `min-h-size-85`, `max-h-size-85`, `size-size-85` | `scale/7800` (624px) |  |
| `size-86` | `--size-86` (spacing) | `--width-size-86`, `--min-width-size-86`, `--max-width-size-86`, `--height-size-86`, `--min-height-size-86`, `--max-height-size-86`, `--size-size-86` | `w-size-86`, `min-w-size-86`, `max-w-size-86`, `h-size-86`, `min-h-size-86`, `max-h-size-86`, `size-size-86` | `scale/7900` (632px) |  |
| `size-87` | `--size-87` (spacing) | `--width-size-87`, `--min-width-size-87`, `--max-width-size-87`, `--height-size-87`, `--min-height-size-87`, `--max-height-size-87`, `--size-size-87` | `w-size-87`, `min-w-size-87`, `max-w-size-87`, `h-size-87`, `min-h-size-87`, `max-h-size-87`, `size-size-87` | `scale/8000` (640px) |  |
| `size-88` | `--size-88` (spacing) | `--width-size-88`, `--min-width-size-88`, `--max-width-size-88`, `--height-size-88`, `--min-height-size-88`, `--max-height-size-88`, `--size-size-88` | `w-size-88`, `min-w-size-88`, `max-w-size-88`, `h-size-88`, `min-h-size-88`, `max-h-size-88`, `size-size-88` | `scale/8100` (648px) |  |
| `size-89` | `--size-89` (spacing) | `--width-size-89`, `--min-width-size-89`, `--max-width-size-89`, `--height-size-89`, `--min-height-size-89`, `--max-height-size-89`, `--size-size-89` | `w-size-89`, `min-w-size-89`, `max-w-size-89`, `h-size-89`, `min-h-size-89`, `max-h-size-89`, `size-size-89` | `scale/8200` (656px) |  |
| `size-90` | `--size-90` (spacing) | `--width-size-90`, `--min-width-size-90`, `--max-width-size-90`, `--height-size-90`, `--min-height-size-90`, `--max-height-size-90`, `--size-size-90` | `w-size-90`, `min-w-size-90`, `max-w-size-90`, `h-size-90`, `min-h-size-90`, `max-h-size-90`, `size-size-90` | `scale/8300` (664px) |  |
| `size-91` | `--size-91` (spacing) | `--width-size-91`, `--min-width-size-91`, `--max-width-size-91`, `--height-size-91`, `--min-height-size-91`, `--max-height-size-91`, `--size-size-91` | `w-size-91`, `min-w-size-91`, `max-w-size-91`, `h-size-91`, `min-h-size-91`, `max-h-size-91`, `size-size-91` | `scale/8400` (672px) |  |
| `size-92` | `--size-92` (spacing) | `--width-size-92`, `--min-width-size-92`, `--max-width-size-92`, `--height-size-92`, `--min-height-size-92`, `--max-height-size-92`, `--size-size-92` | `w-size-92`, `min-w-size-92`, `max-w-size-92`, `h-size-92`, `min-h-size-92`, `max-h-size-92`, `size-size-92` | `scale/8500` (680px) |  |
| `size-93` | `--size-93` (spacing) | `--width-size-93`, `--min-width-size-93`, `--max-width-size-93`, `--height-size-93`, `--min-height-size-93`, `--max-height-size-93`, `--size-size-93` | `w-size-93`, `min-w-size-93`, `max-w-size-93`, `h-size-93`, `min-h-size-93`, `max-h-size-93`, `size-size-93` | `scale/8600` (688px) |  |
| `size-94` | `--size-94` (spacing) | `--width-size-94`, `--min-width-size-94`, `--max-width-size-94`, `--height-size-94`, `--min-height-size-94`, `--max-height-size-94`, `--size-size-94` | `w-size-94`, `min-w-size-94`, `max-w-size-94`, `h-size-94`, `min-h-size-94`, `max-h-size-94`, `size-size-94` | `scale/8700` (696px) |  |
| `size-95` | `--size-95` (spacing) | `--width-size-95`, `--min-width-size-95`, `--max-width-size-95`, `--height-size-95`, `--min-height-size-95`, `--max-height-size-95`, `--size-size-95` | `w-size-95`, `min-w-size-95`, `max-w-size-95`, `h-size-95`, `min-h-size-95`, `max-h-size-95`, `size-size-95` | `scale/8800` (704px) |  |
| `size-96` | `--size-96` (spacing) | `--width-size-96`, `--min-width-size-96`, `--max-width-size-96`, `--height-size-96`, `--min-height-size-96`, `--max-height-size-96`, `--size-size-96` | `w-size-96`, `min-w-size-96`, `max-w-size-96`, `h-size-96`, `min-h-size-96`, `max-h-size-96`, `size-size-96` | `scale/8900` (712px) |  |
| `size-97` | `--size-97` (spacing) | `--width-size-97`, `--min-width-size-97`, `--max-width-size-97`, `--height-size-97`, `--min-height-size-97`, `--max-height-size-97`, `--size-size-97` | `w-size-97`, `min-w-size-97`, `max-w-size-97`, `h-size-97`, `min-h-size-97`, `max-h-size-97`, `size-size-97` | `scale/9000` (720px) |  |
| `size-98` | `--size-98` (spacing) | `--width-size-98`, `--min-width-size-98`, `--max-width-size-98`, `--height-size-98`, `--min-height-size-98`, `--max-height-size-98`, `--size-size-98` | `w-size-98`, `min-w-size-98`, `max-w-size-98`, `h-size-98`, `min-h-size-98`, `max-h-size-98`, `size-size-98` | `scale/9100` (728px) |  |
| `size-99` | `--size-99` (spacing) | `--width-size-99`, `--min-width-size-99`, `--max-width-size-99`, `--height-size-99`, `--min-height-size-99`, `--max-height-size-99`, `--size-size-99` | `w-size-99`, `min-w-size-99`, `max-w-size-99`, `h-size-99`, `min-h-size-99`, `max-h-size-99`, `size-size-99` | `scale/9200` (736px) |  |
| `size-100` | `--size-100` (spacing) | `--width-size-100`, `--min-width-size-100`, `--max-width-size-100`, `--height-size-100`, `--min-height-size-100`, `--max-height-size-100`, `--size-size-100` | `w-size-100`, `min-w-size-100`, `max-w-size-100`, `h-size-100`, `min-h-size-100`, `max-h-size-100`, `size-size-100` | `scale/9300` (744px) |  |
| `size-101` | `--size-101` (spacing) | `--width-size-101`, `--min-width-size-101`, `--max-width-size-101`, `--height-size-101`, `--min-height-size-101`, `--max-height-size-101`, `--size-size-101` | `w-size-101`, `min-w-size-101`, `max-w-size-101`, `h-size-101`, `min-h-size-101`, `max-h-size-101`, `size-size-101` | `scale/9400` (752px) |  |
| `size-102` | `--size-102` (spacing) | `--width-size-102`, `--min-width-size-102`, `--max-width-size-102`, `--height-size-102`, `--min-height-size-102`, `--max-height-size-102`, `--size-size-102` | `w-size-102`, `min-w-size-102`, `max-w-size-102`, `h-size-102`, `min-h-size-102`, `max-h-size-102`, `size-size-102` | `scale/9500` (760px) |  |
| `size-103` | `--size-103` (spacing) | `--width-size-103`, `--min-width-size-103`, `--max-width-size-103`, `--height-size-103`, `--min-height-size-103`, `--max-height-size-103`, `--size-size-103` | `w-size-103`, `min-w-size-103`, `max-w-size-103`, `h-size-103`, `min-h-size-103`, `max-h-size-103`, `size-size-103` | `scale/9600` (768px) |  |
| `size-104` | `--size-104` (spacing) | `--width-size-104`, `--min-width-size-104`, `--max-width-size-104`, `--height-size-104`, `--min-height-size-104`, `--max-height-size-104`, `--size-size-104` | `w-size-104`, `min-w-size-104`, `max-w-size-104`, `h-size-104`, `min-h-size-104`, `max-h-size-104`, `size-size-104` | `scale/9700` (776px) |  |
| `size-105` | `--size-105` (spacing) | `--width-size-105`, `--min-width-size-105`, `--max-width-size-105`, `--height-size-105`, `--min-height-size-105`, `--max-height-size-105`, `--size-size-105` | `w-size-105`, `min-w-size-105`, `max-w-size-105`, `h-size-105`, `min-h-size-105`, `max-h-size-105`, `size-size-105` | `scale/9800` (784px) |  |
| `size-106` | `--size-106` (spacing) | `--width-size-106`, `--min-width-size-106`, `--max-width-size-106`, `--height-size-106`, `--min-height-size-106`, `--max-height-size-106`, `--size-size-106` | `w-size-106`, `min-w-size-106`, `max-w-size-106`, `h-size-106`, `min-h-size-106`, `max-h-size-106`, `size-size-106` | `scale/9900` (792px) |  |
| `size-107` | `--size-107` (spacing) | `--width-size-107`, `--min-width-size-107`, `--max-width-size-107`, `--height-size-107`, `--min-height-size-107`, `--max-height-size-107`, `--size-size-107` | `w-size-107`, `min-w-size-107`, `max-w-size-107`, `h-size-107`, `min-h-size-107`, `max-h-size-107`, `size-size-107` | `scale/10000` (800px) |  |
| `size-108` | `--size-108` (spacing) | `--width-size-108`, `--min-width-size-108`, `--max-width-size-108`, `--height-size-108`, `--min-height-size-108`, `--max-height-size-108`, `--size-size-108` | `w-size-108`, `min-w-size-108`, `max-w-size-108`, `h-size-108`, `min-h-size-108`, `max-h-size-108`, `size-size-108` | `scale/10100` (808px) |  |
| `size-109` | `--size-109` (spacing) | `--width-size-109`, `--min-width-size-109`, `--max-width-size-109`, `--height-size-109`, `--min-height-size-109`, `--max-height-size-109`, `--size-size-109` | `w-size-109`, `min-w-size-109`, `max-w-size-109`, `h-size-109`, `min-h-size-109`, `max-h-size-109`, `size-size-109` | `scale/10200` (816px) |  |
| `size-110` | `--size-110` (spacing) | `--width-size-110`, `--min-width-size-110`, `--max-width-size-110`, `--height-size-110`, `--min-height-size-110`, `--max-height-size-110`, `--size-size-110` | `w-size-110`, `min-w-size-110`, `max-w-size-110`, `h-size-110`, `min-h-size-110`, `max-h-size-110`, `size-size-110` | `scale/10300` (824px) |  |
| `size-111` | `--size-111` (spacing) | `--width-size-111`, `--min-width-size-111`, `--max-width-size-111`, `--height-size-111`, `--min-height-size-111`, `--max-height-size-111`, `--size-size-111` | `w-size-111`, `min-w-size-111`, `max-w-size-111`, `h-size-111`, `min-h-size-111`, `max-h-size-111`, `size-size-111` | `scale/10400` (832px) |  |
| `size-112` | `--size-112` (spacing) | `--width-size-112`, `--min-width-size-112`, `--max-width-size-112`, `--height-size-112`, `--min-height-size-112`, `--max-height-size-112`, `--size-size-112` | `w-size-112`, `min-w-size-112`, `max-w-size-112`, `h-size-112`, `min-h-size-112`, `max-h-size-112`, `size-size-112` | `scale/10500` (840px) |  |
| `size-113` | `--size-113` (spacing) | `--width-size-113`, `--min-width-size-113`, `--max-width-size-113`, `--height-size-113`, `--min-height-size-113`, `--max-height-size-113`, `--size-size-113` | `w-size-113`, `min-w-size-113`, `max-w-size-113`, `h-size-113`, `min-h-size-113`, `max-h-size-113`, `size-size-113` | `scale/10600` (848px) |  |
| `size-114` | `--size-114` (spacing) | `--width-size-114`, `--min-width-size-114`, `--max-width-size-114`, `--height-size-114`, `--min-height-size-114`, `--max-height-size-114`, `--size-size-114` | `w-size-114`, `min-w-size-114`, `max-w-size-114`, `h-size-114`, `min-h-size-114`, `max-h-size-114`, `size-size-114` | `scale/10700` (856px) |  |
| `size-115` | `--size-115` (spacing) | `--width-size-115`, `--min-width-size-115`, `--max-width-size-115`, `--height-size-115`, `--min-height-size-115`, `--max-height-size-115`, `--size-size-115` | `w-size-115`, `min-w-size-115`, `max-w-size-115`, `h-size-115`, `min-h-size-115`, `max-h-size-115`, `size-size-115` | `scale/10800` (864px) |  |
| `size-116` | `--size-116` (spacing) | `--width-size-116`, `--min-width-size-116`, `--max-width-size-116`, `--height-size-116`, `--min-height-size-116`, `--max-height-size-116`, `--size-size-116` | `w-size-116`, `min-w-size-116`, `max-w-size-116`, `h-size-116`, `min-h-size-116`, `max-h-size-116`, `size-size-116` | `scale/10900` (872px) |  |
| `size-117` | `--size-117` (spacing) | `--width-size-117`, `--min-width-size-117`, `--max-width-size-117`, `--height-size-117`, `--min-height-size-117`, `--max-height-size-117`, `--size-size-117` | `w-size-117`, `min-w-size-117`, `max-w-size-117`, `h-size-117`, `min-h-size-117`, `max-h-size-117`, `size-size-117` | `scale/11000` (880px) |  |
| `size-118` | `--size-118` (spacing) | `--width-size-118`, `--min-width-size-118`, `--max-width-size-118`, `--height-size-118`, `--min-height-size-118`, `--max-height-size-118`, `--size-size-118` | `w-size-118`, `min-w-size-118`, `max-w-size-118`, `h-size-118`, `min-h-size-118`, `max-h-size-118`, `size-size-118` | `scale/11100` (888px) |  |
| `size-119` | `--size-119` (spacing) | `--width-size-119`, `--min-width-size-119`, `--max-width-size-119`, `--height-size-119`, `--min-height-size-119`, `--max-height-size-119`, `--size-size-119` | `w-size-119`, `min-w-size-119`, `max-w-size-119`, `h-size-119`, `min-h-size-119`, `max-h-size-119`, `size-size-119` | `scale/11200` (896px) |  |
| `size-120` | `--size-120` (spacing) | `--width-size-120`, `--min-width-size-120`, `--max-width-size-120`, `--height-size-120`, `--min-height-size-120`, `--max-height-size-120`, `--size-size-120` | `w-size-120`, `min-w-size-120`, `max-w-size-120`, `h-size-120`, `min-h-size-120`, `max-h-size-120`, `size-size-120` | `scale/11300` (904px) |  |
| `size-121` | `--size-121` (spacing) | `--width-size-121`, `--min-width-size-121`, `--max-width-size-121`, `--height-size-121`, `--min-height-size-121`, `--max-height-size-121`, `--size-size-121` | `w-size-121`, `min-w-size-121`, `max-w-size-121`, `h-size-121`, `min-h-size-121`, `max-h-size-121`, `size-size-121` | `scale/11400` (912px) |  |
| `size-122` | `--size-122` (spacing) | `--width-size-122`, `--min-width-size-122`, `--max-width-size-122`, `--height-size-122`, `--min-height-size-122`, `--max-height-size-122`, `--size-size-122` | `w-size-122`, `min-w-size-122`, `max-w-size-122`, `h-size-122`, `min-h-size-122`, `max-h-size-122`, `size-size-122` | `scale/11500` (920px) |  |
| `size-123` | `--size-123` (spacing) | `--width-size-123`, `--min-width-size-123`, `--max-width-size-123`, `--height-size-123`, `--min-height-size-123`, `--max-height-size-123`, `--size-size-123` | `w-size-123`, `min-w-size-123`, `max-w-size-123`, `h-size-123`, `min-h-size-123`, `max-h-size-123`, `size-size-123` | `scale/11600` (928px) |  |
| `size-124` | `--size-124` (spacing) | `--width-size-124`, `--min-width-size-124`, `--max-width-size-124`, `--height-size-124`, `--min-height-size-124`, `--max-height-size-124`, `--size-size-124` | `w-size-124`, `min-w-size-124`, `max-w-size-124`, `h-size-124`, `min-h-size-124`, `max-h-size-124`, `size-size-124` | `scale/11700` (936px) |  |
| `size-125` | `--size-125` (spacing) | `--width-size-125`, `--min-width-size-125`, `--max-width-size-125`, `--height-size-125`, `--min-height-size-125`, `--max-height-size-125`, `--size-size-125` | `w-size-125`, `min-w-size-125`, `max-w-size-125`, `h-size-125`, `min-h-size-125`, `max-h-size-125`, `size-size-125` | `scale/11800` (944px) |  |
| `size-126` | `--size-126` (spacing) | `--width-size-126`, `--min-width-size-126`, `--max-width-size-126`, `--height-size-126`, `--min-height-size-126`, `--max-height-size-126`, `--size-size-126` | `w-size-126`, `min-w-size-126`, `max-w-size-126`, `h-size-126`, `min-h-size-126`, `max-h-size-126`, `size-size-126` | `scale/11900` (952px) |  |
| `size-127` | `--size-127` (spacing) | `--width-size-127`, `--min-width-size-127`, `--max-width-size-127`, `--height-size-127`, `--min-height-size-127`, `--max-height-size-127`, `--size-size-127` | `w-size-127`, `min-w-size-127`, `max-w-size-127`, `h-size-127`, `min-h-size-127`, `max-h-size-127`, `size-size-127` | `scale/12000` (960px) |  |
| `size-128` | `--size-128` (spacing) | `--width-size-128`, `--min-width-size-128`, `--max-width-size-128`, `--height-size-128`, `--min-height-size-128`, `--max-height-size-128`, `--size-size-128` | `w-size-128`, `min-w-size-128`, `max-w-size-128`, `h-size-128`, `min-h-size-128`, `max-h-size-128`, `size-size-128` | `scale/12100` (968px) |  |
| `size-129` | `--size-129` (spacing) | `--width-size-129`, `--min-width-size-129`, `--max-width-size-129`, `--height-size-129`, `--min-height-size-129`, `--max-height-size-129`, `--size-size-129` | `w-size-129`, `min-w-size-129`, `max-w-size-129`, `h-size-129`, `min-h-size-129`, `max-h-size-129`, `size-size-129` | `scale/12200` (976px) |  |
| `size-130` | `--size-130` (spacing) | `--width-size-130`, `--min-width-size-130`, `--max-width-size-130`, `--height-size-130`, `--min-height-size-130`, `--max-height-size-130`, `--size-size-130` | `w-size-130`, `min-w-size-130`, `max-w-size-130`, `h-size-130`, `min-h-size-130`, `max-h-size-130`, `size-size-130` | `scale/12300` (984px) |  |
| `size-131` | `--size-131` (spacing) | `--width-size-131`, `--min-width-size-131`, `--max-width-size-131`, `--height-size-131`, `--min-height-size-131`, `--max-height-size-131`, `--size-size-131` | `w-size-131`, `min-w-size-131`, `max-w-size-131`, `h-size-131`, `min-h-size-131`, `max-h-size-131`, `size-size-131` | `scale/12400` (992px) |  |
| `size-132` | `--size-132` (spacing) | `--width-size-132`, `--min-width-size-132`, `--max-width-size-132`, `--height-size-132`, `--min-height-size-132`, `--max-height-size-132`, `--size-size-132` | `w-size-132`, `min-w-size-132`, `max-w-size-132`, `h-size-132`, `min-h-size-132`, `max-h-size-132`, `size-size-132` | `scale/12500` (1000px) |  |
| `size-133` | `--size-133` (spacing) | `--width-size-133`, `--min-width-size-133`, `--max-width-size-133`, `--height-size-133`, `--min-height-size-133`, `--max-height-size-133`, `--size-size-133` | `w-size-133`, `min-w-size-133`, `max-w-size-133`, `h-size-133`, `min-h-size-133`, `max-h-size-133`, `size-size-133` | `scale/12600` (1008px) |  |
| `size-134` | `--size-134` (spacing) | `--width-size-134`, `--min-width-size-134`, `--max-width-size-134`, `--height-size-134`, `--min-height-size-134`, `--max-height-size-134`, `--size-size-134` | `w-size-134`, `min-w-size-134`, `max-w-size-134`, `h-size-134`, `min-h-size-134`, `max-h-size-134`, `size-size-134` | `scale/12700` (1016px) |  |
| `size-135` | `--size-135` (spacing) | `--width-size-135`, `--min-width-size-135`, `--max-width-size-135`, `--height-size-135`, `--min-height-size-135`, `--max-height-size-135`, `--size-size-135` | `w-size-135`, `min-w-size-135`, `max-w-size-135`, `h-size-135`, `min-h-size-135`, `max-h-size-135`, `size-size-135` | `scale/12800` (1024px) |  |
| `size-136` | `--size-136` (spacing) | `--width-size-136`, `--min-width-size-136`, `--max-width-size-136`, `--height-size-136`, `--min-height-size-136`, `--max-height-size-136`, `--size-size-136` | `w-size-136`, `min-w-size-136`, `max-w-size-136`, `h-size-136`, `min-h-size-136`, `max-h-size-136`, `size-size-136` | `scale/12900` (1032px) |  |
| `size-137` | `--size-137` (spacing) | `--width-size-137`, `--min-width-size-137`, `--max-width-size-137`, `--height-size-137`, `--min-height-size-137`, `--max-height-size-137`, `--size-size-137` | `w-size-137`, `min-w-size-137`, `max-w-size-137`, `h-size-137`, `min-h-size-137`, `max-h-size-137`, `size-size-137` | `scale/13000` (1040px) |  |
| `size-138` | `--size-138` (spacing) | `--width-size-138`, `--min-width-size-138`, `--max-width-size-138`, `--height-size-138`, `--min-height-size-138`, `--max-height-size-138`, `--size-size-138` | `w-size-138`, `min-w-size-138`, `max-w-size-138`, `h-size-138`, `min-h-size-138`, `max-h-size-138`, `size-size-138` | `scale/13100` (1048px) |  |
| `size-139` | `--size-139` (spacing) | `--width-size-139`, `--min-width-size-139`, `--max-width-size-139`, `--height-size-139`, `--min-height-size-139`, `--max-height-size-139`, `--size-size-139` | `w-size-139`, `min-w-size-139`, `max-w-size-139`, `h-size-139`, `min-h-size-139`, `max-h-size-139`, `size-size-139` | `scale/13200` (1056px) |  |
| `size-140` | `--size-140` (spacing) | `--width-size-140`, `--min-width-size-140`, `--max-width-size-140`, `--height-size-140`, `--min-height-size-140`, `--max-height-size-140`, `--size-size-140` | `w-size-140`, `min-w-size-140`, `max-w-size-140`, `h-size-140`, `min-h-size-140`, `max-h-size-140`, `size-size-140` | `scale/13300` (1064px) |  |
| `size-141` | `--size-141` (spacing) | `--width-size-141`, `--min-width-size-141`, `--max-width-size-141`, `--height-size-141`, `--min-height-size-141`, `--max-height-size-141`, `--size-size-141` | `w-size-141`, `min-w-size-141`, `max-w-size-141`, `h-size-141`, `min-h-size-141`, `max-h-size-141`, `size-size-141` | `scale/13400` (1072px) |  |
| `size-142` | `--size-142` (spacing) | `--width-size-142`, `--min-width-size-142`, `--max-width-size-142`, `--height-size-142`, `--min-height-size-142`, `--max-height-size-142`, `--size-size-142` | `w-size-142`, `min-w-size-142`, `max-w-size-142`, `h-size-142`, `min-h-size-142`, `max-h-size-142`, `size-size-142` | `scale/13500` (1080px) |  |
| `size-143` | `--size-143` (spacing) | `--width-size-143`, `--min-width-size-143`, `--max-width-size-143`, `--height-size-143`, `--min-height-size-143`, `--max-height-size-143`, `--size-size-143` | `w-size-143`, `min-w-size-143`, `max-w-size-143`, `h-size-143`, `min-h-size-143`, `max-h-size-143`, `size-size-143` | `scale/13600` (1088px) |  |
| `size-144` | `--size-144` (spacing) | `--width-size-144`, `--min-width-size-144`, `--max-width-size-144`, `--height-size-144`, `--min-height-size-144`, `--max-height-size-144`, `--size-size-144` | `w-size-144`, `min-w-size-144`, `max-w-size-144`, `h-size-144`, `min-h-size-144`, `max-h-size-144`, `size-size-144` | `scale/13700` (1096px) |  |
| `size-145` | `--size-145` (spacing) | `--width-size-145`, `--min-width-size-145`, `--max-width-size-145`, `--height-size-145`, `--min-height-size-145`, `--max-height-size-145`, `--size-size-145` | `w-size-145`, `min-w-size-145`, `max-w-size-145`, `h-size-145`, `min-h-size-145`, `max-h-size-145`, `size-size-145` | `scale/13800` (1104px) |  |
| `size-146` | `--size-146` (spacing) | `--width-size-146`, `--min-width-size-146`, `--max-width-size-146`, `--height-size-146`, `--min-height-size-146`, `--max-height-size-146`, `--size-size-146` | `w-size-146`, `min-w-size-146`, `max-w-size-146`, `h-size-146`, `min-h-size-146`, `max-h-size-146`, `size-size-146` | `scale/13900` (1112px) |  |
| `size-147` | `--size-147` (spacing) | `--width-size-147`, `--min-width-size-147`, `--max-width-size-147`, `--height-size-147`, `--min-height-size-147`, `--max-height-size-147`, `--size-size-147` | `w-size-147`, `min-w-size-147`, `max-w-size-147`, `h-size-147`, `min-h-size-147`, `max-h-size-147`, `size-size-147` | `scale/14000` (1120px) |  |
| `size-148` | `--size-148` (spacing) | `--width-size-148`, `--min-width-size-148`, `--max-width-size-148`, `--height-size-148`, `--min-height-size-148`, `--max-height-size-148`, `--size-size-148` | `w-size-148`, `min-w-size-148`, `max-w-size-148`, `h-size-148`, `min-h-size-148`, `max-h-size-148`, `size-size-148` | `scale/14100` (1128px) |  |
| `size-149` | `--size-149` (spacing) | `--width-size-149`, `--min-width-size-149`, `--max-width-size-149`, `--height-size-149`, `--min-height-size-149`, `--max-height-size-149`, `--size-size-149` | `w-size-149`, `min-w-size-149`, `max-w-size-149`, `h-size-149`, `min-h-size-149`, `max-h-size-149`, `size-size-149` | `scale/14200` (1136px) |  |
| `size-150` | `--size-150` (spacing) | `--width-size-150`, `--min-width-size-150`, `--max-width-size-150`, `--height-size-150`, `--min-height-size-150`, `--max-height-size-150`, `--size-size-150` | `w-size-150`, `min-w-size-150`, `max-w-size-150`, `h-size-150`, `min-h-size-150`, `max-h-size-150`, `size-size-150` | `scale/14300` (1144px) |  |
| `size-151` | `--size-151` (spacing) | `--width-size-151`, `--min-width-size-151`, `--max-width-size-151`, `--height-size-151`, `--min-height-size-151`, `--max-height-size-151`, `--size-size-151` | `w-size-151`, `min-w-size-151`, `max-w-size-151`, `h-size-151`, `min-h-size-151`, `max-h-size-151`, `size-size-151` | `scale/14400` (1152px) |  |
| `size-152` | `--size-152` (spacing) | `--width-size-152`, `--min-width-size-152`, `--max-width-size-152`, `--height-size-152`, `--min-height-size-152`, `--max-height-size-152`, `--size-size-152` | `w-size-152`, `min-w-size-152`, `max-w-size-152`, `h-size-152`, `min-h-size-152`, `max-h-size-152`, `size-size-152` | `scale/14500` (1160px) |  |
| `size-153` | `--size-153` (spacing) | `--width-size-153`, `--min-width-size-153`, `--max-width-size-153`, `--height-size-153`, `--min-height-size-153`, `--max-height-size-153`, `--size-size-153` | `w-size-153`, `min-w-size-153`, `max-w-size-153`, `h-size-153`, `min-h-size-153`, `max-h-size-153`, `size-size-153` | `scale/14600` (1168px) |  |
| `size-154` | `--size-154` (spacing) | `--width-size-154`, `--min-width-size-154`, `--max-width-size-154`, `--height-size-154`, `--min-height-size-154`, `--max-height-size-154`, `--size-size-154` | `w-size-154`, `min-w-size-154`, `max-w-size-154`, `h-size-154`, `min-h-size-154`, `max-h-size-154`, `size-size-154` | `scale/14700` (1176px) |  |
| `size-155` | `--size-155` (spacing) | `--width-size-155`, `--min-width-size-155`, `--max-width-size-155`, `--height-size-155`, `--min-height-size-155`, `--max-height-size-155`, `--size-size-155` | `w-size-155`, `min-w-size-155`, `max-w-size-155`, `h-size-155`, `min-h-size-155`, `max-h-size-155`, `size-size-155` | `scale/14800` (1184px) |  |
| `size-156` | `--size-156` (spacing) | `--width-size-156`, `--min-width-size-156`, `--max-width-size-156`, `--height-size-156`, `--min-height-size-156`, `--max-height-size-156`, `--size-size-156` | `w-size-156`, `min-w-size-156`, `max-w-size-156`, `h-size-156`, `min-h-size-156`, `max-h-size-156`, `size-size-156` | `scale/14900` (1192px) |  |
| `size-157` | `--size-157` (spacing) | `--width-size-157`, `--min-width-size-157`, `--max-width-size-157`, `--height-size-157`, `--min-height-size-157`, `--max-height-size-157`, `--size-size-157` | `w-size-157`, `min-w-size-157`, `max-w-size-157`, `h-size-157`, `min-h-size-157`, `max-h-size-157`, `size-size-157` | `scale/15000` (1200px) |  |
| `size-158` | `--size-158` (spacing) | `--width-size-158`, `--min-width-size-158`, `--max-width-size-158`, `--height-size-158`, `--min-height-size-158`, `--max-height-size-158`, `--size-size-158` | `w-size-158`, `min-w-size-158`, `max-w-size-158`, `h-size-158`, `min-h-size-158`, `max-h-size-158`, `size-size-158` | `scale/15100` (1208px) |  |
| `size-159` | `--size-159` (spacing) | `--width-size-159`, `--min-width-size-159`, `--max-width-size-159`, `--height-size-159`, `--min-height-size-159`, `--max-height-size-159`, `--size-size-159` | `w-size-159`, `min-w-size-159`, `max-w-size-159`, `h-size-159`, `min-h-size-159`, `max-h-size-159`, `size-size-159` | `scale/15200` (1216px) |  |
| `size-160` | `--size-160` (spacing) | `--width-size-160`, `--min-width-size-160`, `--max-width-size-160`, `--height-size-160`, `--min-height-size-160`, `--max-height-size-160`, `--size-size-160` | `w-size-160`, `min-w-size-160`, `max-w-size-160`, `h-size-160`, `min-h-size-160`, `max-h-size-160`, `size-size-160` | `scale/15300` (1224px) |  |
| `size-161` | `--size-161` (spacing) | `--width-size-161`, `--min-width-size-161`, `--max-width-size-161`, `--height-size-161`, `--min-height-size-161`, `--max-height-size-161`, `--size-size-161` | `w-size-161`, `min-w-size-161`, `max-w-size-161`, `h-size-161`, `min-h-size-161`, `max-h-size-161`, `size-size-161` | `scale/15400` (1232px) |  |
| `size-162` | `--size-162` (spacing) | `--width-size-162`, `--min-width-size-162`, `--max-width-size-162`, `--height-size-162`, `--min-height-size-162`, `--max-height-size-162`, `--size-size-162` | `w-size-162`, `min-w-size-162`, `max-w-size-162`, `h-size-162`, `min-h-size-162`, `max-h-size-162`, `size-size-162` | `scale/15500` (1240px) |  |
| `size-163` | `--size-163` (spacing) | `--width-size-163`, `--min-width-size-163`, `--max-width-size-163`, `--height-size-163`, `--min-height-size-163`, `--max-height-size-163`, `--size-size-163` | `w-size-163`, `min-w-size-163`, `max-w-size-163`, `h-size-163`, `min-h-size-163`, `max-h-size-163`, `size-size-163` | `scale/15600` (1248px) |  |
| `size-164` | `--size-164` (spacing) | `--width-size-164`, `--min-width-size-164`, `--max-width-size-164`, `--height-size-164`, `--min-height-size-164`, `--max-height-size-164`, `--size-size-164` | `w-size-164`, `min-w-size-164`, `max-w-size-164`, `h-size-164`, `min-h-size-164`, `max-h-size-164`, `size-size-164` | `scale/15700` (1256px) |  |
| `size-165` | `--size-165` (spacing) | `--width-size-165`, `--min-width-size-165`, `--max-width-size-165`, `--height-size-165`, `--min-height-size-165`, `--max-height-size-165`, `--size-size-165` | `w-size-165`, `min-w-size-165`, `max-w-size-165`, `h-size-165`, `min-h-size-165`, `max-h-size-165`, `size-size-165` | `scale/15800` (1264px) |  |
| `size-166` | `--size-166` (spacing) | `--width-size-166`, `--min-width-size-166`, `--max-width-size-166`, `--height-size-166`, `--min-height-size-166`, `--max-height-size-166`, `--size-size-166` | `w-size-166`, `min-w-size-166`, `max-w-size-166`, `h-size-166`, `min-h-size-166`, `max-h-size-166`, `size-size-166` | `scale/15900` (1272px) |  |
| `size-167` | `--size-167` (spacing) | `--width-size-167`, `--min-width-size-167`, `--max-width-size-167`, `--height-size-167`, `--min-height-size-167`, `--max-height-size-167`, `--size-size-167` | `w-size-167`, `min-w-size-167`, `max-w-size-167`, `h-size-167`, `min-h-size-167`, `max-h-size-167`, `size-size-167` | `scale/16000` (1280px) |  |
| `size-168` | `--size-168` (spacing) | `--width-size-168`, `--min-width-size-168`, `--max-width-size-168`, `--height-size-168`, `--min-height-size-168`, `--max-height-size-168`, `--size-size-168` | `w-size-168`, `min-w-size-168`, `max-w-size-168`, `h-size-168`, `min-h-size-168`, `max-h-size-168`, `size-size-168` | `scale/16100` (1288px) |  |
| `size-169` | `--size-169` (spacing) | `--width-size-169`, `--min-width-size-169`, `--max-width-size-169`, `--height-size-169`, `--min-height-size-169`, `--max-height-size-169`, `--size-size-169` | `w-size-169`, `min-w-size-169`, `max-w-size-169`, `h-size-169`, `min-h-size-169`, `max-h-size-169`, `size-size-169` | `scale/16200` (1296px) |  |
| `size-170` | `--size-170` (spacing) | `--width-size-170`, `--min-width-size-170`, `--max-width-size-170`, `--height-size-170`, `--min-height-size-170`, `--max-height-size-170`, `--size-size-170` | `w-size-170`, `min-w-size-170`, `max-w-size-170`, `h-size-170`, `min-h-size-170`, `max-h-size-170`, `size-size-170` | `scale/16300` (1304px) |  |
| `size-171` | `--size-171` (spacing) | `--width-size-171`, `--min-width-size-171`, `--max-width-size-171`, `--height-size-171`, `--min-height-size-171`, `--max-height-size-171`, `--size-size-171` | `w-size-171`, `min-w-size-171`, `max-w-size-171`, `h-size-171`, `min-h-size-171`, `max-h-size-171`, `size-size-171` | `scale/16400` (1312px) |  |
| `size-172` | `--size-172` (spacing) | `--width-size-172`, `--min-width-size-172`, `--max-width-size-172`, `--height-size-172`, `--min-height-size-172`, `--max-height-size-172`, `--size-size-172` | `w-size-172`, `min-w-size-172`, `max-w-size-172`, `h-size-172`, `min-h-size-172`, `max-h-size-172`, `size-size-172` | `scale/16500` (1320px) |  |
| `size-173` | `--size-173` (spacing) | `--width-size-173`, `--min-width-size-173`, `--max-width-size-173`, `--height-size-173`, `--min-height-size-173`, `--max-height-size-173`, `--size-size-173` | `w-size-173`, `min-w-size-173`, `max-w-size-173`, `h-size-173`, `min-h-size-173`, `max-h-size-173`, `size-size-173` | `scale/16600` (1328px) |  |
| `size-174` | `--size-174` (spacing) | `--width-size-174`, `--min-width-size-174`, `--max-width-size-174`, `--height-size-174`, `--min-height-size-174`, `--max-height-size-174`, `--size-size-174` | `w-size-174`, `min-w-size-174`, `max-w-size-174`, `h-size-174`, `min-h-size-174`, `max-h-size-174`, `size-size-174` | `scale/16700` (1336px) |  |
| `size-175` | `--size-175` (spacing) | `--width-size-175`, `--min-width-size-175`, `--max-width-size-175`, `--height-size-175`, `--min-height-size-175`, `--max-height-size-175`, `--size-size-175` | `w-size-175`, `min-w-size-175`, `max-w-size-175`, `h-size-175`, `min-h-size-175`, `max-h-size-175`, `size-size-175` | `scale/16800` (1344px) |  |
| `size-176` | `--size-176` (spacing) | `--width-size-176`, `--min-width-size-176`, `--max-width-size-176`, `--height-size-176`, `--min-height-size-176`, `--max-height-size-176`, `--size-size-176` | `w-size-176`, `min-w-size-176`, `max-w-size-176`, `h-size-176`, `min-h-size-176`, `max-h-size-176`, `size-size-176` | `scale/16900` (1352px) |  |
| `size-177` | `--size-177` (spacing) | `--width-size-177`, `--min-width-size-177`, `--max-width-size-177`, `--height-size-177`, `--min-height-size-177`, `--max-height-size-177`, `--size-size-177` | `w-size-177`, `min-w-size-177`, `max-w-size-177`, `h-size-177`, `min-h-size-177`, `max-h-size-177`, `size-size-177` | `scale/17000` (1360px) |  |
| `size-178` | `--size-178` (spacing) | `--width-size-178`, `--min-width-size-178`, `--max-width-size-178`, `--height-size-178`, `--min-height-size-178`, `--max-height-size-178`, `--size-size-178` | `w-size-178`, `min-w-size-178`, `max-w-size-178`, `h-size-178`, `min-h-size-178`, `max-h-size-178`, `size-size-178` | `scale/17100` (1368px) |  |
| `size-179` | `--size-179` (spacing) | `--width-size-179`, `--min-width-size-179`, `--max-width-size-179`, `--height-size-179`, `--min-height-size-179`, `--max-height-size-179`, `--size-size-179` | `w-size-179`, `min-w-size-179`, `max-w-size-179`, `h-size-179`, `min-h-size-179`, `max-h-size-179`, `size-size-179` | `scale/17200` (1376px) |  |
| `size-180` | `--size-180` (spacing) | `--width-size-180`, `--min-width-size-180`, `--max-width-size-180`, `--height-size-180`, `--min-height-size-180`, `--max-height-size-180`, `--size-size-180` | `w-size-180`, `min-w-size-180`, `max-w-size-180`, `h-size-180`, `min-h-size-180`, `max-h-size-180`, `size-size-180` | `scale/17300` (1384px) |  |
| `size-181` | `--size-181` (spacing) | `--width-size-181`, `--min-width-size-181`, `--max-width-size-181`, `--height-size-181`, `--min-height-size-181`, `--max-height-size-181`, `--size-size-181` | `w-size-181`, `min-w-size-181`, `max-w-size-181`, `h-size-181`, `min-h-size-181`, `max-h-size-181`, `size-size-181` | `scale/17400` (1392px) |  |
| `size-182` | `--size-182` (spacing) | `--width-size-182`, `--min-width-size-182`, `--max-width-size-182`, `--height-size-182`, `--min-height-size-182`, `--max-height-size-182`, `--size-size-182` | `w-size-182`, `min-w-size-182`, `max-w-size-182`, `h-size-182`, `min-h-size-182`, `max-h-size-182`, `size-size-182` | `scale/17500` (1400px) |  |
| `size-183` | `--size-183` (spacing) | `--width-size-183`, `--min-width-size-183`, `--max-width-size-183`, `--height-size-183`, `--min-height-size-183`, `--max-height-size-183`, `--size-size-183` | `w-size-183`, `min-w-size-183`, `max-w-size-183`, `h-size-183`, `min-h-size-183`, `max-h-size-183`, `size-size-183` | `scale/17600` (1408px) |  |
| `size-184` | `--size-184` (spacing) | `--width-size-184`, `--min-width-size-184`, `--max-width-size-184`, `--height-size-184`, `--min-height-size-184`, `--max-height-size-184`, `--size-size-184` | `w-size-184`, `min-w-size-184`, `max-w-size-184`, `h-size-184`, `min-h-size-184`, `max-h-size-184`, `size-size-184` | `scale/17700` (1416px) |  |
| `size-185` | `--size-185` (spacing) | `--width-size-185`, `--min-width-size-185`, `--max-width-size-185`, `--height-size-185`, `--min-height-size-185`, `--max-height-size-185`, `--size-size-185` | `w-size-185`, `min-w-size-185`, `max-w-size-185`, `h-size-185`, `min-h-size-185`, `max-h-size-185`, `size-size-185` | `scale/17800` (1424px) |  |
| `size-186` | `--size-186` (spacing) | `--width-size-186`, `--min-width-size-186`, `--max-width-size-186`, `--height-size-186`, `--min-height-size-186`, `--max-height-size-186`, `--size-size-186` | `w-size-186`, `min-w-size-186`, `max-w-size-186`, `h-size-186`, `min-h-size-186`, `max-h-size-186`, `size-size-186` | `scale/17900` (1432px) |  |
| `size-187` | `--size-187` (spacing) | `--width-size-187`, `--min-width-size-187`, `--max-width-size-187`, `--height-size-187`, `--min-height-size-187`, `--max-height-size-187`, `--size-size-187` | `w-size-187`, `min-w-size-187`, `max-w-size-187`, `h-size-187`, `min-h-size-187`, `max-h-size-187`, `size-size-187` | `scale/18000` (1440px) |  |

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

## Semánticos · movimiento (7)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `duration/level-1` | — (solo código) | `--transition-duration-level-1` | `duration-level-1` | 100ms |  |
| `duration/level-2` | — (solo código) | `--transition-duration-level-2` | `duration-level-2` | 150ms |  |
| `duration/level-3` | — (solo código) | `--transition-duration-level-3` | `duration-level-3` | 200ms |  |
| `duration/level-4` | — (solo código) | `--transition-duration-level-4` | `duration-level-4` | 300ms |  |
| `duration/level-5` | — (solo código) | `--transition-duration-level-5` | `duration-level-5` | 400ms |  |
| `ease/enter` | — (solo código) | `--ease-enter` | `ease-enter` | cubic-bezier(0, 0, 0.35, 1) |  |
| `ease/exit` | — (solo código) | `--ease-exit` | `ease-exit` | cubic-bezier(0.65, 0, 1, 1) |  |

## Semánticos · tipografía (18)

| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |
|---|---|---|---|---|---|
| `font/sans` | `--font-sans` (font) | `--font-sans` | `font-sans` | `typography/family` (Manrope) |  |
| `text/heading-h1` | `--text-heading-h1` (size), `--leading-heading-h1` (line height), `--tracking-heading-h1` (tracking), `--font-heading-h1` (weight) | `--text-heading-h1` (+ line-height, letter-spacing, font-weight) | `text-heading-h1` | `typography/size/xlg` (24px) / `typography/line-height/xlg` (32px) · `typography/weight/bold` (700) · -0.0063em |  |
| `text/heading-h2` | `--text-heading-h2` (size), `--leading-heading-h2` (line height), `--tracking-heading-h2` (tracking), `--font-heading-h2` (weight) | `--text-heading-h2` (+ line-height, letter-spacing, font-weight) | `text-heading-h2` | `typography/size/lg` (20px) / `typography/line-height/lg` (28px) · `typography/weight/bold` (700) · -0.0052em |  |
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
