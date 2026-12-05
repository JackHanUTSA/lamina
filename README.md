# LAMINA

Hand-laid carbon fibre for sport bikes. **Counted in plies.**

A brand identity and single-page site built around one real part —
a wet lay-up tank cover — photographed as it actually is.

## What's here

| path | |
|---|---|
| `index.html` | the site (static, no build step) |
| `landing.css` | rebuilt landing tokens, layout, states and responsive behavior |
| `landing.js` / `fitment-brief.mjs` | mobile navigation and local-only fitment brief copy/download |
| `product-preview.js` | interactive hero using the unchanged cover GLB |
| `styles.css` / `motion.css` | retained earlier landing styles; not loaded by the rebuilt index |
| `DESIGN.md` / `.impeccable/design.json` | implemented visual-system documentation |
| `img/` | product photography, 10s film (MP4 + WebM), poster |
| `fonts/` | self-hosted Archivo — OFL licensed |
| `brand/BRAND.md` | positioning, palette, type, part-code scheme |
| `brand/assets/` | logo marks (SVG + PNG 32-1024px), twill pattern |
    | `model/sportbike.glb` | donor sport bike, CC0 public domain, unbranded, 599 named parts |
    | `bike.js` / `bike-model.js` | scroll-scrubbed teardown rig (three.js r169, vendored, MIT) |

## Photo-guided tank-cover model

`cover.html` keeps the first delivered model's shape and viewer layout. The only visible product change is a clean, unified exterior color in place of the marked photograph. The original proportions, filler opening, positions, vertex normals, UV coordinates, triangle indices, camera presets, lighting composition and CSS are preserved. Clean carbon is the default; Original photo remains an optional comparison in the original two-option surface control.

`tools/build_cover.py` reproduces the first geometry with Python, NumPy and Pillow. No crown reshaping or additional smoothing is applied. Material roughness, metalness and clearcoat settings match the original photo material; only its color texture is replaced. Run `python -m unittest discover -s tests -v` to verify original geometry fingerprints as well as textures, topology, compatible exports and OBJ normals.

Lighting and left/right balance are reviewed as QA checks, not added as extra user controls or used to redesign the approved form.

The exterior silhouette and opening are manually traced from `img/tank-top.jpg`; `img/tank-under.jpg` is a qualitative reference for the open shell. It is not an AI scan or photogrammetric reconstruction. Depth, curvature, thickness, hidden details and perspective correction are estimated. Coordinate scale is normalized and **not measured**. Do not use this mesh for manufacturing, fitment or structural analysis. The source image already contains edited lighting and a brand overlay; photo mode retains those pixels and baked reflections. Studio mode is illustrative, not a measured material reconstruction.

Outputs: `model/tank-cover-smooth.glb` (clean carbon finish), `model/tank-cover-photo.glb` (compatible alias of the same updated model), `model/tank-cover-photo.obj`, `model/tank-cover-validation.json`. GLB embeds clean carbon with the existing LAMINA lockup composited once at its original photo-guided UV placement. The marked source photograph, lighting patches and unverified part code are not reintroduced. Build checks include finite coordinates, nondegenerate triangles, two-face edge incidence and consistent winding. `vendor/OrbitControls.js` and `vendor/RGBELoader.js` are Three.js r169, MIT.

## Rebuilt landing and verification

The hero uses the existing cover GLB, with Angle/Top/Under presets and a link to the unchanged full viewer. The landing removes unsupported production/fitment claims and the old placeholder CTA. Fitment preparation is local only: it creates text for copy/download and never submits a request or order. JavaScript-disabled pages retain navigation, product imagery and downloads; brief submission is disabled. Reduced motion removes smooth scrolling and the tall bike scroll track.

Run `python -m unittest discover -s tests -v`, `node --test tests/fitment-brief.test.mjs`, `node --check landing.js` and `node --check product-preview.js`. Browser QA covers desktop/mobile bounds, hero presets, navigation, clipboard/text download, literal-text handling, reduced motion, no-script fallback, all five bike stages and injected model-load failure recovery.

The six screenshot resources yielded sixteen installed native skill definitions in the default Hermes profile. Their optional CLIs, authenticated MCP services and generation credits are not configured by that installation. See `DESIGN-SOURCES.md`, retained license texts, and `tools/design-skills-manifest.json` for provenance and integration limits.

## Deploy

Static files. Any host works. For GitHub Pages: Settings -> Pages ->
deploy from `main` / root. `.nojekyll` is present so Jekyll stays out of it.

## The positioning

The part is hand wet lay-up, not autoclave prepreg — so the brand never
claims "aerospace grade". It leads with the underside, which is the
surface most carbon brands crop out of the photo.

## Not done yet

- No trademark or domain clearance on the name LAMINA
- Wordmark is set type, not drawn letterforms
- Gold accent untested against real gloss clearcoat in sunlight
- Part code `LMN-R6-TNK-2T-G` assumes R6 fitment — unverified

## Third-party assets

- `model/sportbike.glb` — CC0 / public domain, original unbranded model, metre scale.
  No attribution required; credited here anyway.
- `vendor/three.module.js`, `vendor/GLTFLoader.js`, `vendor/BufferGeometryUtils.js` — three.js r169, MIT.
- `env/studio_1k.hdr` — Poly Haven "photo_studio_01", CC0. Real captured light
  probe; the reflections on the carbon come from this, not from guesswork.
- `img/cf-*.jpg` — ambientCG "Fabric004" carbon weave, CC0. Scanned, not drawn:
  a hand-tiled weave alternates float directions and reads as herringbone.
- Fonts: Archivo, JetBrains Mono — SIL Open Font License.
