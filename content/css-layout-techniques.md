---
title: "Modern CSS Layout Techniques"
date: 2026-04-10
tags: ["CSS", "Frontend", "Design"]
excerpt: "A comparison of CSS Grid, Flexbox, and modern layout approaches. When to use each and how they complement each other."
---

## CSS Grid: Two-Dimensional Layout

CSS Grid excels at two-dimensional layouts — both rows and columns simultaneously.

```css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}
```

This creates a responsive grid that automatically adjusts the number of columns based on available space.

## Flexbox: One-Dimensional Flow

Flexbox shines for one-dimensional layouts — distributing space along a single axis:

```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

## When to Use Which

| Scenario | Best Choice |
|----------|------------|
| Page layout with header, sidebar, main, footer | CSS Grid |
| Navigation bar with spaced links | Flexbox |
| Card grid that auto-fills | CSS Grid |
| Centering a single element | Flexbox |
| Form row with label + input | Flexbox |

## Modern Features Worth Knowing

### Container Queries

```css
@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
```

### Subgrid

Subgrid allows nested grids to align with their parent grid tracks — great for card layouts where you want headings and buttons to align across cards.

### The `:has()` Selector

```css
.card:has(img) {
  grid-column: span 2;
}
```

## Real-World Layout Pattern

A common modern layout combines Grid for the page structure and Flexbox for component-level alignment:

```css
.page {
  display: grid;
  grid-template-areas: "header header" "sidebar main" "footer footer";
  grid-template-columns: 250px 1fr;
}
```
