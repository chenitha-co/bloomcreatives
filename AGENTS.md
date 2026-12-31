# BLOOM Creatives — AI Agent Instructions

This file is the single source of truth for all AI coding agents working in this repository.

## 1. Preserve the existing website
- Inspect the repository and relevant files before making changes.
- Treat the current implementation as the source of truth.
- Make only changes explicitly requested by the user.
- Preserve existing pages, components, features, content, assets, routes, and working behaviour unless asked otherwise.
- Do not redesign, migrate frameworks, replace libraries, or restructure the project without explicit approval.
- Follow the stack, conventions, and architecture already used in this repository.

## 2. Strict colour protection — mandatory
**Never change any website colour unless the user explicitly asks for that colour change.**
- Preserve all existing colour values and treatments exactly, including backgrounds, text, gradients, borders, shadows, icons, overlays, hover, focus, active, and responsive states.
- Do not introduce new colours or adjust colours based on personal preference.
- New pages, sections, components, and states must reuse the existing project palette and colour tokens.
- Do not globally recolour, normalize, simplify, or refactor the palette.
- Do not change colours during unrelated layout, responsive, animation, accessibility, or performance work.
- If the user requests a colour change, change only the specific colour(s) and elements requested. Keep every other colour unchanged.
- If the requested colour change is unclear, ask for clarification before editing.
- Preserve the exact black and royal-violet values already present in the project. Never guess or substitute shades.

## 3. Design consistency
- Preserve BLOOM Creatives' existing premium, minimal, dark visual identity.
- Keep typography, font weights, hierarchy, spacing, alignment, radii, borders, shadows, gradients, and effects consistent with the current design.
- Reuse existing components and patterns where possible.
- New UI must look native to the existing website.
- Do not remove or simplify visual effects unless explicitly requested.
- Do not change copy, headings, labels, prices, images, or content unless the task requires it.

## 4. Responsive design
- Preserve correct behaviour on mobile, tablet, and desktop.
- Do not fix one viewport by breaking another.
- Follow existing breakpoints and responsive patterns.
- Prevent horizontal overflow, clipped content, overlapping elements, unreadable text, and unintended blank space.
- Preserve existing mobile-specific decisions unless the user requests a change.
- Check navigation, menus, buttons, cards, forms, galleries, and pricing sections at relevant viewport sizes.

## 5. Animation and interaction
- Preserve existing animations, transitions, hover effects, scroll effects, and interactions.
- Keep motion smooth; avoid jank, flicker, layout shifts, and stuck loading states.
- Respect reduced-motion preferences where practical without unexpectedly removing the normal experience.
- Avoid unnecessary animation dependencies.
- Ensure every visible interactive control performs its intended action.

## 6. Performance
- Optimize images and media without visibly degrading quality.
- Use appropriate lazy loading while keeping above-the-fold content fast.
- Avoid unnecessary re-renders, oversized bundles, blocking scripts, and duplicate dependencies.
- Prevent repeated image loading, layout shifts, and scroll-related loading bugs.
- Keep the experience efficient on mobile and desktop without sacrificing visual quality.

## 7. Code quality and project structure
- Follow the existing framework, language, formatting, naming conventions, and folder structure.
- Keep code readable, maintainable, and reusable.
- Avoid duplicated styles, conflicting overrides, unnecessary abstractions, and dead code.
- Do not delete, rename, move, or overwrite existing files or assets unless explicitly requested and impact-checked.
- Do not add dependencies unless genuinely necessary.
- Never expose secrets, API keys, credentials, or private environment values.

## 8. Accessibility, SEO, and security
- Use semantic elements and accessible names for controls.
- Preserve keyboard navigation and visible focus indicators.
- Provide meaningful image alternative text where appropriate.
- Maintain heading hierarchy and readable contrast without changing the established palette.
- Preserve existing metadata, canonical URLs, social metadata, and structured data unless asked to change them.
- Preserve authentication, authorization, database, storage, and access-control behaviour.
- Never weaken security policies or expose private data to make a feature work.
- Validate and safely handle user input.

## 9. Required workflow
1. Understand the exact requested outcome.
2. Inspect relevant files and current implementation before editing.
3. Check possible effects on other pages, components, and devices.
4. Make the smallest change that fulfils the request.
5. Verify that no unrequested colours or designs were changed.
6. Run relevant existing build, lint, type-check, and test commands when available.
7. Check affected pages at desktop and mobile sizes when possible.
8. Fix regressions caused by the change.
9. Report what changed and which checks were actually completed. Never claim unrun checks passed.

## 10. Git and deployment
- Use clear commit messages.
- Do not force-push, rewrite history, delete branches, or remove commits unless explicitly requested.
- Do not commit secrets or unrelated generated files.
- Do not deploy or change production settings unless asked.
- Verify deployment before reporting it as successful.

## Priority
The user's explicit instructions override general design preferences. A request to change one element is not permission to change unrelated elements. **Colour changes are prohibited unless explicitly requested by the user.**
