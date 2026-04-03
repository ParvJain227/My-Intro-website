[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/D2TIbfOf)
# Introduction to Software Systems S26 
## Assignment 2

The assignment is available [here](https://arihant25.github.io/iss-s26-a2/).

[This](https://hackmd.io/tNHsqwNhRoy12Oql-5cpwQ) is where you can ask questions about it, for which you will receive answers [here](https://hackmd.io/KiR2DviZT8OyzNutMPdK9w).

# Course Project

**1. Name & Roll Number:** Parv Jain (2025101121)
**9. Live URL:**  https://web.iiit.ac.in/~parv.jain/
**Topic of my Site:** Minecraft

---

## 1. Feature Choices & Implementations(Group A & B)

**Group A: A1 Filterable & Bookmarkable Project Index**
For the data management feature,I built the multi-tag filter on the Projects page.I wanted to make sure that if someone clicked a few filters and refreshed the page(or copied the link to send to someone),the filters wouldn't reset.To handle this,my JS uses the History API(`history.pushState`)to put the active tags into the URL as strings (like `?tags=cunplugged,twixt,iot`).When the page loads,the script checks the URL for those parameters and automatically rebuilds the correct state.

**Group B: B2 Collapsible Timeline with Event Delegation**
For the DOM,I chose the interactive academic timeline on the About page.To make it efficient,I used event delegation ,instead of attaching six different event listeners to every single timeline item,there is just one listener on the parent `<ul>` container that figures out what was clicked using `event.target`.For the opening animation,I used the CSS `max-height` transition to get a smooth sliding effect.The JS also dynamically toggles the `aria-expanded` attributes.

---

## 2. Typographic Pairing & Justification

* **Display Font:** `'Press Start 2P'`
* **Body Font:** `'VT323'`

**Justification:** Since the whole site is built around a Minecraft,the font had to match.I chose `'Press Start 2P'` for my headings,nav links and buttons because it has Minecraft look.However,'Press Start 2P' is super wide so it looks bad in big text blocks.Because of that,I paired it with `'VT323'` for all my paragraphs.It still looks like a Minecraft font,but it is much easier to read.

---

## 3. Animation Justifications

**1. Hero Entrance Sequence (`@keyframes dropIn`)**
* **What it communicates:** I added a drop-in animation to the homepage header.Instead of everything flashing onto the screen at once,the title,subtitle,and button fall in one after the other.This naturally pulls the user's eyes down the screen in the correct reading order.The falling effect also looks a bit like blocks "spawning" into the game,which adds to the Minecraft-like feel.

**2. Scroll-Triggered Reveal (Intersection Observer)**
* **What it communicates:** I used this on the "Current Skills" section so the boxes only fade in when the user scrolls down to them.This helps guide attention.

**3. Button Hover Micro-Interaction (`ease-in-out` transition)**
* **What it communicates:** Instead of a default,instant color swap,I used a custom `ease-in-out` transition for the transform and box-shadow properties on hover.Thisgives the buttons a smooth,feel—like pushing a minecraft button, rather than just clicking a link.

---

## Validation & Audits
*(Note: Images are in the `/images` folder)*

### 5. W3C HTML Validation (Zero Errors)
![W3C HTML Validation 1](images/w3c-validation1.png)
![W3C HTML Validation 2](images/w3c-validation2.png)
![W3C HTML Validation 3](images/w3c-validation3.png)
![W3C HTML Validation 4](images/w3c-validation4.png)

### 6. Lighthouse Audit (Scores >= 85)
![Lighthouse Audit 1](images/lighthouse-audit1.png)
![Lighthouse Audit 2](images/lighthouse-audit2.png)
![Lighthouse Audit 3](images/lighthouse-audit3.png)
![Lighthouse Audit 4](images/lighthouse-audit4.png)

### 7. WCAG AA Contrast Check (Light Theme)
![WebAIM Contrast Check - Light Theme](images/contrast-a-l.png)

### 8. WCAG AA Contrast Check (Dark Theme)
![WebAIM Contrast Check - Dark Theme](images/contrast-a-d.png)