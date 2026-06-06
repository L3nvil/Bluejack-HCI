# Good OLd' Bakery Website

This is a responsive website prototype for Good OLd' Bakery created as part of a Human-Computer Interaction (HCI) class assignment.

## Project Structure
```
good-old-bakery/
├── css/
│   ├── styles.css          # Main stylesheet
│   └── responsive.css      # Responsive design styles
├── js/
│   ├── products.js         # Product data and filtering logic
│   └── form-validation.js  # Form validation without regex
├── images/
│   ├── products/           # Product images
│   ├── locations/          # Location images
│   └── team/               # Team member images
├── pages/
│   ├── index.html          # Home page
│   ├── products.html       # Products page
│   ├── about.html          # About Us page
│   ├── register.html       # Registration page
│   └── location.html       # Locations page
└── README.md
```

## HCI Principles Applied

### 1. Interaction Design Fundamentals
- Focus on reducing negative user experiences (frustration, confusion)
- Enhancing positive experiences (enjoyment, engagement through appealing design)

### 2. Cognitive Aspects
- Clear visual hierarchy guiding user attention
- Proper use of whitespace to reduce cognitive load
- Salient elements for important information (promotions, calls-to-action)
- Simple, intuitive forms following Google's search principle

### 3. Social Interaction
- Community-focused registration messaging
- Social sharing readiness (social links in footer)
- Location pages facilitating real-world social connections

### 4. Emotional Design
- Warm color palette evoking comfort and nostalgia
- High-quality, appealing food photography
- Friendly, welcoming tone throughout the site
- Design elements that create positive emotional responses

### 5. Interface Design
- Consistent navigation across all pages
- Responsive design adapting to different devices
- Clear feedback for interactive elements (buttons, forms)
- Effective use of GUI principles (windows, icons, menus, pointer concepts)

### 6. Interaction Types Supported
- **Instructing**: Clear labels and instructions in forms
- **Conversing**: Friendly copy that engages users
- **Manipulating**: Interactive elements (buttons, form controls, navigation)
- **Exploring**: Easy browsing of products and locations

## Technical Features

### Responsive Design
- Mobile-first approach with media queries
- Viewport meta tag for proper mobile rendering
- Flexible grid layouts that adapt to screen size

### CSS Properties Used
1. Layout (display, grid, flexbox)
2. Positioning (position, float, clear)
3. Typography (font-family, font-size, font-weight)
4. Colors (background-color, color)
5. Effects (box-shadow, transform, transition)
6. Borders and radius
7. Spacing (margin, padding)

### JavaScript Implementation
- Product filtering without page reload
- Form validation with 5 validation types (no regex):
  1. Required field validation
  2. Email format validation (without regex)
  3. Password strength validation (length, numbers, letters)
  4. Confirm password matching
  5. Age verification (minimum 13 years old)
- 5+ form components:
  1. Text input (full name)
  2. Email input
  3. Password input
  4. Date input
  5. Radio buttons (gender selection)

## Files to Note
- `HCI_Design_Plan.md`: Detailed plan explaining HCI theory application
- All HTML files contain semantic structure with header, nav, main, footer
- External CSS only (no internal or inline styles)
- CSS box positioning used for layout (no tables)

## How to View
Open any of the HTML files in the `pages/` directory in a web browser to view the website. The responsive design will adapt to different screen sizes.

## References
- COMP6176 Human-Computer Interaction Course Materials (Interaction Design, Understanding and Conceptualizing Interaction, Cognitive Aspects, Social Interaction, Emotional Interaction, Interfaces, Review I)