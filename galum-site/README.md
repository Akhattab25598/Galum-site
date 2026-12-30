# GALUM website prototype

## Run it
Open `index.html` in a browser, or from this folder run `python3 -m http.server 8000` and visit http://localhost:8000.

## Change the colours (one place)
Edit `css/themes.css`. Choose a theme in `js/config.js`: `theme: "classic" | "navy" | "editorial" | "minimal"`.
Pages, cart and checkout are not touched when you switch.

## Add or edit products
Edit `js/products.js`. Each object is one model; add entries to `colors` for each colourway, with its photos in `assets/products/`. Set `price`, `compareAt` (strike-through old price), `sizes`, `tags`, `isNew`.

## Where orders go
Prototype: orders are saved in the browser's localStorage (key `galum_orders`) on the device that placed them. Nothing reaches a real business system yet. To view them, open the browser console and run `localStorage.getItem("galum_orders")`.
To send real orders, set `ordersEndpoint` in `js/config.js` to a URL that accepts a JSON POST.

## Placeholders to replace
Prices, descriptions, sizes, contact details, announcement, campaign text, and brand story.
