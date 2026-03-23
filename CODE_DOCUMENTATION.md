# Code Documentation - Profile App

## 1. Project Purpose
This Expo app is a one-page personal portfolio/profile screen for **Geh Fabris Kum**.  
It presents profile details, skills, hobbies, featured projects, quote, and contact actions in a polished mobile UI.

## 2. Main Technologies
- Expo + React Native
- Expo Router (single-screen route setup)
- TypeScript
- `@expo/vector-icons` (Ionicons)
- React Native `Animated` API for reveal and floating effects

## 3. Key File Structure
- `app/_layout.tsx`
  Handles global navigation layout and status bar.  
  Current setup renders only one route: `index`.
- `app/index.tsx`
  Main screen UI and logic (all sections, data, animations, styles, CTA actions).
- `assets/images/me.jpg`
  Profile image used in the hero card.
- `assets/images/projects/project-booking.png`
  Generated image for Project Card 1.
- `assets/images/projects/project-dashboard.png`
  Generated image for Project Card 2.
- `assets/images/projects/project-store.png`
  Generated image for Project Card 3.
- `app.json`
  Expo app configuration.

## 4. Screen Architecture (`app/index.tsx`)
The screen is built as a vertical `ScrollView` with staged reveal animations.

### Sections (top to bottom)
1. Hero Card
2. Skills Toolkit
3. Hobbies & Energy
4. Featured Projects
5. Quote
6. Contact CTA

## 5. Data Model
### `PROFILE`
Contains personal content rendered across the page:
- `name`, `title`, `location`
- `bio`
- `email`, `phone`
- `skills` array
- `hobbies` array
- `quote`

### `PROJECTS`
Array of 3 project objects:
- `title`
- `summary`
- `stack` array
- `image` (local `require(...)`)

## 6. Animation System
### `Reveal` component
A reusable wrapper that animates each section by:
- Fading in (`opacity`)
- Sliding up (`translateY`)
- Staggering based on `index`

### Floating background orb
`Animated.loop` drives subtle vertical movement for visual depth.  
This animation starts on mount and stops on unmount.

## 7. Styling System
### `palette` object
Centralized color tokens used throughout the UI:
- `page`, `surface`
- `navy`, `slate`, `muted`
- `line`
- `primary`, `cyan`, `orange`
- `softCyan`

### Style strategy
- Card-based layout with soft shadows and borders
- Consistent spacing and rounded corners
- High-contrast CTA area for contact conversion
- Brand-aligned accents inspired by Kumtech palette

## 8. Interaction Behavior
In the Contact section:
- `Email Me` button uses `Linking.openURL('mailto:...')`
- `Call Me` button uses `Linking.openURL('tel:...')`

## 9. How To Update Content
To edit text/content, update:
- `PROFILE` object in `app/index.tsx`

To edit project cards, update:
- `PROJECTS` array in `app/index.tsx`
- Replace image files in `assets/images/projects/` if needed

To change colors globally, update:
- `palette` object in `app/index.tsx`

## 10. Run and Validate
- Start dev server: `npm start`
- Run lint: `npm run lint`

## 11. Notes
- The app is currently configured as a single-page experience.
- Documentation comments were added inside `app/index.tsx` to explain major blocks.
