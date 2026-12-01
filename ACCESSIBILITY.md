# Accessibility — agent guide

**Read when** the change touches any UI: markup, components, forms, focus, motion, color, or a story.
**Target:** WCAG 2.2 AA. A change with new accessibility violations is not done.

## Rules

### Structure

- Use the native element. Actions are `<button>`; navigation is `<Link>` (internal) or `<a href>` (external).
  - ❌ `<div onClick={save}>Save</div>` ✅ `<Button onClick={save}>Save</Button>`
- Each page has exactly one `<main id="main">` and one `<h1>`. Heading levels never skip (`h2` → `h4` ❌).
- A layout that renders navigation before `<main>` also renders a "Skip to content" link as its first focusable element, pointing to `#main`.
- Don't remove or change `<html lang>` in `app/layout.tsx`.

### Keyboard & focus

- Every interactive element works with the keyboard alone. Never use a positive `tabIndex`.
- Never remove focus styles without a visible replacement. `outline-none` is only allowed when focus shows another way: `focus-visible:ring-*` on the element, `focus-within:` on its wrapper, or `data-[highlighted]:` on Radix/cmdk list items.
  - ❌ `outline-none` alone ✅ `outline-none focus-visible:ring-2 focus-visible:ring-ring`
- For dialog, sheet, popover, select, combobox, tooltip, use the component from `~/components/ui`. Never hand-roll an overlay; Radix already handles focus trap, `Esc`, and focus restore.
- Clickable targets are at least 24×24px (`size-6`).

### Names & labels

- Every form control has a visible label linked by `htmlFor`/`id`. A placeholder is not a label.
- A field error is text linked to its control: `aria-invalid` on the control, `aria-describedby` pointing to the error's `id`.
- Icon-only buttons need `aria-label`. ✅ `<Button aria-label="Close"><XIcon aria-hidden /></Button>`
- Icons next to text get `aria-hidden`.
- Every dialog/sheet renders a title (`Dialog.Title`). If the design shows none, hide it visually (`sr-only`); don't omit it.
- Images: meaningful → describe the content in `alt`. Decorative → `alt=""`.
- Link text names the destination. ❌ "Click here" ✅ "View order #123"
- Async results the user must notice: use `toast` from `~/components/ui` (already announced), or render the message inside `role="status"` (info) or `role="alert"` (errors).

### Visual & motion

- Text contrast ≥ 4.5:1 (≥ 3:1 for large text, icons, borders, focus rings). Use `DESIGN.md` tokens; check new token pairings in both themes.
- Never use color alone to convey meaning; add text or an icon.
- Every animation (GSAP, CSS) is disabled or reduced under `prefers-reduced-motion` (`motion-reduce:` in Tailwind, `matchMedia("(prefers-reduced-motion: reduce)")` in JS).
- Layout works at 320px width with no horizontal scroll.

### Tests & stories

- In specs, query by role and accessible name: `getByRole("button", { name: "Save" })`. Don't use `getByTestId` when a role query works; failing to find it by role is itself an a11y bug.
- Every new UI component gets a story. Axe runs on every story and fails `pnpm test` (`a11y: { test: "error" }` in `.storybook/preview.tsx`).

## Known gaps

These stories are set to `a11y: { test: "todo" }` (warn only). **When you touch one of these components, fix its violations and delete the override line in its story file.** Never copy their patterns into new code, and never add a new `"todo"` override.

| Component           | Violations                                          |
| ------------------- | --------------------------------------------------- |
| `button`            | `button-name` (icon-only variant has no label)      |
| `calendar`          | `color-contrast` (outside-month days, 4.15:1)       |
| `combobox`          | `button-name`, `aria-dialog-name`                   |
| `date-picker`       | `button-name`, `aria-dialog-name`                   |
| `date-range-picker` | `button-name`, `aria-dialog-name`, `color-contrast` |
| `input`             | `label` (story renders an unlabeled input)          |
| `popover`           | `aria-dialog-name`                                  |
| `select`            | `button-name`, `aria-hidden-focus`                  |

## Stop and ask

- An axe violation you can't fix without changing a design token or the visual design.
- You believe an axe rule is a false positive. Don't disable it on your own.
- The design asks for something that breaks a rule above (no visible label, color-only state, a custom overlay).

## Verify before done

```bash
pnpm check:lint        # jsx-a11y rules
pnpm test              # specs + axe on every story
CHANGED=$(git status --porcelain -uall | awk '{print $NF}' | grep -E '\.tsx?$')   # files you touched
echo "$CHANGED" | xargs grep -nE "<(div|span)[^>]*onClick" /dev/null   # expect none
echo "$CHANGED" | xargs grep -nE "tabIndex=\{?[1-9]" /dev/null        # expect none
echo "$CHANGED" | xargs grep -n "outline-none" /dev/null               # review each hit: a focus replacement must exist
```

Then state in your summary that you did a keyboard-only pass of the changed UI (Tab, Shift+Tab, Enter/Space, Esc), or that you couldn't run one.
