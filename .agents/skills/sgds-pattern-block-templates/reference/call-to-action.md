# Call to Action Block Reference

Call-to-action blocks surface the primary action on a page or section. Use **Primary button styling** to emphasize the main CTA.

## Primary CTA Pattern

```html
<div class="sgds:flex sgds:flex-col sgds:gap-layout-sm sgds:items-start">
  <h2 class="sgds:text-heading-md">Heading</h2>
  <p class="sgds:text-body-md">Description text explaining the action.</p>
  <sgds-button variant="primary">
    Primary Action
  </sgds-button>
</div>
```

## Variants

| Variant | When to use |
|---|---|
| **Primary** (recommended) | Main call-to-action on dashboards, hero sections, request forms |
| Secondary | Alternative actions, less important CTAs |
| Outline | Tertiary actions, cancel/skip buttons |

## Storybook Reference

**[Call to Action block](https://raw.githubusercontent.com/GovTechSG/sgds-web-component/refs/heads/master/stories/blocks/call-to-action.stories.js)** — Copy template functions and story variations for different layouts, copy lengths, and visual treatments.

Extract template functions from the Storybook file and adapt the layout, button text, and messaging to your use case. Always use `variant="primary"` on the main CTA button.
