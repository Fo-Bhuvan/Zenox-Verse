# Zenox Verse

Zenox Verse is an independent digital studio founded by Bhuvan Jha. This repository contains the studio’s website, including its services, selected work, client feedback, and founder links.

## What you can try

- **Table & Toast menu demo** lets visitors adjust quantities for three sample dishes, see the total in rupees, and reset the selection. The dialog runs in the browser and sends no orders.
- **Project brief builder** turns a name and project idea into a message you can copy or select for manual sharing.
- **Studio showcase** includes expandable service descriptions, a canvas-rendered hero illustration, project cards, and a client feedback summary.

## Run locally

Use Git, Python 3, and a modern browser. The studio site uses plain HTML, CSS, and JavaScript with no package installation.

```bash
git clone https://github.com/Fo-Bhuvan/Zenox-Verse.git
cd Zenox-Verse
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). Use `python3` if that is your Python command. Serving through localhost makes it easier to try the clipboard control. If copying is unavailable, select and copy the brief manually.

## Source guide

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Studio homepage, embedded styles, canvas illustration, services, project cards, and both dialogs |
| [src/cafe.html](src/cafe.html), [src/cafe.js](src/cafe.js), [src/cafe.css](src/cafe.css) | Standalone Café Bliss experiment with a sample menu, cart, and WhatsApp link |
| [cafe.jsx](cafe.jsx), [src/App.jsx](src/App.jsx) | React café experiments with separate dependencies and no checked-in package manifest |
| [Calcu.html](Calcu.html), [clock.html](clock.html) | Earlier standalone web experiments |

Edit the services, project links, and feedback in `index.html`. The Table & Toast dish names and prices are in its inline script. The standalone Café Bliss experiment uses a sample WhatsApp number. Use the homepage demo when presenting the menu without opening an external ordering channel.

## Smoke check

1. Open **Projects → Try the menu**. Add an iced latte and avocado toast. The total should read ₹400. Reset and check that it returns to ₹0.
2. Open **Start a project**, enter sample details, and choose **Prepare brief**. Check that the generated message contains both fields.
3. Resize the browser to a phone width and check the homepage and both dialogs.

[Founder portfolio source](https://github.com/Fo-Bhuvan/Bhuvan.in) · [LinkedIn](https://www.linkedin.com/in/bhuvan-jha-63a163357/)
