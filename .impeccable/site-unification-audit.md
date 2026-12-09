# Site-wide identity: route inventory

Owner request: review every page after showing the inconsistent purchase and profile-builder identities. The owner delegated the professional decision; the approved homepage now supplies the shared brand. The saved example remains exempt.

This inventory includes every `page.tsx` route. A shared layout, header, controls, community styles and campaign styles cover routes whose individual page source needs no change. API handlers, server actions, authentication rules, payment processing, database schema and production records are outside this visual change. The purchase quantity starts at one pixel; a quantity passed by the map still takes precedence.

| Route | Source | Visual family |
| --- | --- | --- |
| `/administracao/aquisicao` | `src/app/administracao/aquisicao/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/administracao/comunidade/mural` | `src/app/administracao/comunidade/mural/page.tsx` | Community system; shared network CSS and navigation |
| `/administracao/comunidade/oportunidades/[id]` | `src/app/administracao/comunidade/oportunidades/[id]/page.tsx` | Community system; shared network CSS and navigation |
| `/administracao/comunidade/oportunidades/nova` | `src/app/administracao/comunidade/oportunidades/nova/page.tsx` | Community system; shared network CSS and navigation |
| `/administracao/comunidade/oportunidades` | `src/app/administracao/comunidade/oportunidades/page.tsx` | Community system; shared network CSS and navigation |
| `/administracao/comunidade` | `src/app/administracao/comunidade/page.tsx` | Community system; shared network CSS and navigation |
| `/administracao/comunidade/pessoas/[id]` | `src/app/administracao/comunidade/pessoas/[id]/page.tsx` | Community system; shared network CSS and navigation |
| `/administracao` | `src/app/administracao/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/cadastro` | `src/app/cadastro/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/campanhas/[id]` | `src/app/campanhas/[id]/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/campanhas` | `src/app/campanhas/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/comprar` | `src/app/comprar/page.tsx` | Purchase; space/profile/payment-summary states |
| `/comprar/sucesso` | `src/app/comprar/sucesso/page.tsx` | Purchase; space/profile/payment-summary states |
| `/comunidade/aprender/[id]` | `src/app/comunidade/aprender/[id]/page.tsx` | Community system; shared network CSS and navigation |
| `/comunidade/aprender` | `src/app/comunidade/aprender/page.tsx` | Community system; shared network CSS and navigation |
| `/comunidade/mural` | `src/app/comunidade/mural/page.tsx` | Community system; shared network CSS and navigation |
| `/comunidade/oportunidades/[id]` | `src/app/comunidade/oportunidades/[id]/page.tsx` | Community system; shared network CSS and navigation |
| `/comunidade` | `src/app/comunidade/page.tsx` | Community system; shared network CSS and navigation |
| `/comunidade/painel` | `src/app/comunidade/painel/page.tsx` | Community system; shared network CSS and navigation |
| `/comunidade/participar` | `src/app/comunidade/participar/page.tsx` | Community system; shared network CSS and navigation |
| `/comunidade/regras` | `src/app/comunidade/regras/page.tsx` | Community system; shared network CSS and navigation |
| `/conteudos/[id]` | `src/app/conteudos/[id]/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/conteudos` | `src/app/conteudos/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/conversas/[id]` | `src/app/conversas/[id]/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/criar` | `src/app/criar/page.tsx` | Profile builder; shared brand and local form/preview |
| `/descobrir` | `src/app/descobrir/page.tsx` | Discovery/profile; shared brand, existing real-data components |
| `/dicas/[slug]` | `src/app/dicas/[slug]/page.tsx` | Reading; article/list/filter system |
| `/dicas` | `src/app/dicas/page.tsx` | Reading; article/list/filter system |
| `/empresa/[id]` | `src/app/empresa/[id]/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/entrar` | `src/app/entrar/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/entregas/[id]` | `src/app/entregas/[id]/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/exemplos/inicio` | `src/app/exemplos/inicio/page.tsx` | Archived example; original cream/lime world |
| `/ferramentas` | `src/app/ferramentas/page.tsx` | Existing local creator studio; shared identity regression check |
| `/influencer/[handle]/midia-kit` | `src/app/influencer/[handle]/midia-kit/page.tsx` | Discovery/profile; shared brand, existing real-data components |
| `/influencer/[handle]` | `src/app/influencer/[handle]/page.tsx` | Discovery/profile; shared brand, existing real-data components |
| `/login` | `src/app/login/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/marcas` | `src/app/marcas/page.tsx` | Discovery/profile; shared brand, existing real-data components |
| `/marcas/painel/campanha/[id]` | `src/app/marcas/painel/campanha/[id]/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/marcas/painel` | `src/app/marcas/painel/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/meu-painel` | `src/app/meu-painel/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/meu-perfil` | `src/app/meu-perfil/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/minhas-candidaturas` | `src/app/minhas-candidaturas/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/` | `src/app/page.tsx` | Approved photographic homepage; unchanged composition |
| `/privacidade` | `src/app/privacidade/page.tsx` | Account/operations; shared market styles, auth gates preserved |
| `/ranking` | `src/app/ranking/page.tsx` | Discovery/profile; shared brand, existing real-data components |
| `/termos` | `src/app/termos/page.tsx` | Legal reading; existing terms unchanged |
| `/tiktok` | `src/app/tiktok/page.tsx` | Creator entry; existing purpose with unified brand |
| `/ugc` | `src/app/ugc/page.tsx` | Creator entry; existing purpose with unified brand |
| `/vitrine` | `src/app/vitrine/page.tsx` | Creator entry; existing purpose with unified brand |

## Verification boundary

The public route families are captured at desktop and mobile sizes. Additional purchase, builder, community and brand-directory captures use intermediate, owner and small-phone widths. Article content and real access gates are checked separately. Authenticated records and public creator/campaign/brand detail records cannot be invented to make screenshots: those paths are reviewed through their shared source and their real access/empty/not-found states. No production payment or test profile is submitted.

## Final confirmation evidence

The production build and explicit TypeScript check passed. The confirmation packet at `.impeccable/review/site-unification/after/checks.json` contains 52 public page/viewport checks, 21 workflow/article/access checks, 23 protected route checks and no failures. There are 61 required PNGs listed individually with dimensions in `after/manifest.json`. Root opened every final PNG: all show their named route/state, fully loaded from the document top, with the two named builder-preview captures intentionally limited to that element. Homepage lazy imagery was settled before its final capture. Desktop/mobile are 1440×1000 and 390×844; additional widths are 1000, 1846 and 360 pixels. Reduced motion was enabled for capture stability.

The purchase form was exercised through quantity, orientation, map position, profile and payment summary. Payment was never submitted. Builder tests used browser-local synthetic drafts and preview only. Filters, menu keyboard/Escape/focus restoration, eight article routes, consent refusal and draft restoration passed. The access harness was corrected to follow the existing source contract: member routes redirect to sign-in; unauthorized administrator routes render Next's not-found response, which can be streamed with HTTP 200 and the `NEXT_HTTP_ERROR_FALLBACK;404` marker. Three access gates were also checked in the real browser. These checks do not verify signed-in creator/admin workflows.

The detector ran once and produced 272 advisory findings (117 color, 155 font), with no primary findings; the original canonical scope was homepage-only when it ran. Its unchanged JSON is `.impeccable/site-unification-detection.json`. No second detector was run.

## Independent review and correction

The fresh reviewer opened all 61 required captures and returned `fix` on four material findings: a legacy green community band, condensed Clerk titles and heavy outer shadow, remaining platform emoji icons, and the brand-directory search button protruding beyond its panel at 360px. Those four items were corrected in one batch. The production rebuild and explicit typecheck passed again, and the same 61 capture files were replaced, reopened and confirmed valid. The repeated public/workflow/access checks retain 52/21/23 entries with no failures; `reviewFixEvidence` in the final checks JSON includes the rendered font, field colors, outer shadow and search-row containment measurements.

The reviewer's subsequent verdict pass scored all four fixes **resolved**, with `disposition: ship`. Its scope is the scored fixes, not a fresh whole-surface approval. The full review and scored return are preserved in `.impeccable/site-unification-finish-review.md`. No UI changes followed the final captures. Canonical DESIGN/sidecar and the documentation review were reconciled against the finished source and evidence.
