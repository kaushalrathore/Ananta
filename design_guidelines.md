# Design Guidelines: Ananta PVC & UPVC Furniture Website

## Design Approach

**Reference-Based Approach** drawing from premium furniture e-commerce leaders (West Elm, CB2, Article) combined with modern component libraries (Aceternity UI + Shadcn). This balances visual richness with functional elegance, appropriate for a luxury furniture brand.

**Core Principle**: Create an immersive, premium shopping experience where every interaction reinforces craftsmanship and quality, while maintaining effortless navigation and estimation functionality.

---

## Color Palette

### Primary Colors (Based on Logo)
- **Deep Black**: 0 0% 8% - Primary backgrounds, text headers, navigation
- **Premium Gold**: 45 100% 51% - Accent elements, CTAs, highlights, borders
- **Pure White**: 0 0% 98% - Card backgrounds, content areas, alternating sections
- **Warm Gold Variant**: 43 96% 67% - Hover states, secondary accents

### Supporting Colors
- **Charcoal Gray**: 0 0% 20% - Secondary text, subtle borders
- **Soft Gray**: 0 0% 45% - Body text, descriptions
- **Light Gray**: 0 0% 96% - Section backgrounds, card borders
- **Gold Glow**: 45 100% 51% / 0.15 - Subtle glows and overlays

### Dark Mode Implementation
Maintain consistent dark backgrounds (Deep Black) across all pages with white text and gold accents. Form inputs use charcoal backgrounds (0 0% 15%) with white text.

---

## Typography

**Font Families** (via Google Fonts):
- **Primary**: 'Playfair Display' (serif) - Headlines, hero text, luxury emphasis
- **Secondary**: 'Inter' (sans-serif) - Body text, navigation, forms
- **Accent**: 'Montserrat' (sans-serif) - CTAs, labels, price tags

**Type Scale**:
- Hero Headlines: text-6xl to text-7xl, font-bold, Playfair Display
- Section Headers: text-4xl to text-5xl, font-semibold, Playfair Display
- Subsections: text-2xl to text-3xl, font-medium, Inter
- Body Text: text-base to text-lg, font-normal, Inter
- Captions/Labels: text-sm, font-medium, Montserrat, tracking-wide, uppercase

**Line Height**: Generous spacing (leading-relaxed for body, leading-tight for headlines)

---

## Layout System

**Spacing Primitives**: Tailwind units of **4, 8, 12, 16, 20, 24** (e.g., p-4, gap-8, mb-12, py-20)

**Container Widths**:
- Full-bleed sections: w-full with inner max-w-7xl mx-auto
- Content sections: max-w-6xl mx-auto px-6
- Text content: max-w-4xl for optimal readability

**Grid Systems**:
- Product grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Service cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6
- Gallery: Masonry-style grid with varying heights

**Vertical Rhythm**: py-16 to py-24 for desktop sections, py-12 for mobile

---

## Component Library

### Navigation
- **Sticky Header**: Black background with gold underline on active items, smooth backdrop-blur
- **Overlay Menu** (mobile): Full-screen slide-in with staggered animation, gold accent lines
- Gold "Get Your Estimation" CTA button in header with subtle glow effect

### Hero Section
- **Full-viewport hero** (90vh) with high-quality furniture imagery or video background
- Dark overlay (black with 40% opacity) for text readability
- Centered content: Large Playfair headline + supporting text + dual CTAs
- Subtle parallax scroll effect on background image

### Cards & Product Display
- **Product Cards**: White backgrounds with subtle shadow on hover, gold border accent on top
- Image aspect ratio: 4:3 or 16:9 for consistency
- Card hover: Lift effect (translateY) + enhanced shadow + gold border glow
- "View More" links in gold with arrow icons (Lucide React)

### Carousel/Slider
- **Product Slider**: Smooth Lenis-powered horizontal scroll with snap points
- Navigation dots in gold, large touch-friendly areas
- Auto-play with pause on hover, 5-second intervals

### Smart Popup
- **Entrance**: Fade-in + gentle scale (0.95 to 1) after 10-15 seconds
- Dark backdrop with 60% opacity blur
- White card with gold accent border, centered content
- "Get Estimate" (gold button) + "Maybe Later" (outline button)
- Session storage to prevent re-display

### Estimation Calculator
- **Step-by-step interface** with progress indicator (gold accent)
- Item selection: Card-based with icons, gold border on selection
- Input fields: Dark backgrounds with gold focus rings
- Running total: Large, prominent display with smooth number animations
- "Add to List" micro-interaction with success feedback

### Forms
- Floating labels with smooth transitions
- Gold underline focus state, error states in red (0 84% 60%)
- Large touch targets (min 44px height)
- Loading states with gold spinner, success states with checkmark animation

### Gallery Lightbox
- Full-screen overlay with black background
- Image zoom with pinch/scroll gestures
- Navigation arrows in gold, smooth fade transitions
- Close button with backdrop click to dismiss

### Footer
- Three-column layout (desktop): Company info, Quick links, Newsletter
- Black background with white text, gold divider lines
- Social icons in white with gold hover state
- Newsletter input with inline gold submit button

---

## Animations & Interactions

**Scroll Animations** (Lenis-powered):
- Smooth scroll momentum with 0.8 ease
- Parallax on hero images (slower scroll rate)
- Fade-up sections on scroll into view with stagger
- Product cards scale-in on viewport entry

**Micro-interactions**:
- Button ripple effect on click (gold)
- Input focus: Border color transition + subtle scale
- Card hover: Transform + shadow transition over 300ms
- Estimation total: CountUp animation for numbers

**Performance**: Use `will-change` sparingly, prefer transform and opacity, lazy load images below fold

---

## Images

### Required Images & Placement

**Home Page**:
- **Hero Image**: Full-width luxury furniture showroom or modern PVC kitchen (1920x1080px minimum), dark overlay for text contrast
- **About Section**: 2-column layout with professional workshop/craftsman image (800x600px)
- **Product Highlights**: 3-4 featured furniture items with white backgrounds (600x450px each)
- **Carousel Images**: 6-8 different furniture types (beds, TV units, kitchens, lofts) - 1200x800px each

**Services Page**:
- Icon-based service cards with subtle background patterns (no large images needed)
- Optional: Hero banner showing comprehensive furniture installation (1920x600px)

**Gallery Page**:
- 20-30 high-quality project installation photos in various sizes for masonry grid
- Mix of close-ups and room shots, all professionally photographed

**About Page**:
- Company timeline with milestone images (400x300px each)
- Team photo or workshop environment (1200x600px)

**Contact Page**:
- Google Maps embed (no image needed)
- Optional: Store front or workshop exterior (600x400px)

**Estimation Page**:
- Icon-based item selection (vector icons from Lucide, no photos needed)

### Image Treatment
- Subtle vignette on hero images
- Consistent saturation and contrast across all product photos
- Lazy loading with blur-up placeholders (LQIP)
- WebP format with JPEG fallback

---

## Accessibility & Performance

- Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text
- Focus indicators: 3px gold outline with offset
- Keyboard navigation: Logical tab order, skip links
- Screen reader: Semantic HTML, ARIA labels on interactive elements
- Target Lighthouse score: 95+ (Performance, Accessibility, Best Practices, SEO)
- Image optimization: Next.js Image component with responsive srcsets

---

## Unique Brand Elements

- **Gold Accent Line**: 2px horizontal gold lines as section dividers
- **Craftsman Badge**: Small gold badge icon for "Handcrafted Quality" callouts
- **Price Display**: Large numbers in Montserrat with "₹" symbol, gold color
- **Testimonials**: Elegant quote marks in gold, italic Playfair for quotes
- **Material Tags**: Small pills with gold borders for "PVC", "UPVC" labels