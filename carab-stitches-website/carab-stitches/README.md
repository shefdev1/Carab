# CARAB STITCHES — Website project

A responsive modest-fashion storefront built with HTML, CSS and vanilla JavaScript, with Google Apps Script + Google Sheets order capture and an optional Node.js local server.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Visit `http://localhost:3000`.

You can also open `index.html` directly, although the Node server is recommended for testing.

## Connect order forms to Google Sheets
1. Create a new Google Sheet.
2. Open **Extensions → Apps Script**.
3. Replace the editor contents with `Code.gs` from this project.
4. Save, then choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and access to **Anyone**. Deploy and authorise when prompted.
6. Copy the deployed web app URL ending in `/exec`.
7. Open `config.js` and replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL.
8. Set `WHATSAPP_NUMBER`, `BUSINESS_EMAIL` and `INSTAGRAM_URL` to the business's real details.
9. Submit a test consultation and order. Confirm that rows appear in the `Website Orders` tab.

The website sends URL-encoded form data to Apps Script. Because browser cross-origin rules prevent reading the Apps Script response in this lightweight setup, the browser displays a submission acknowledgement after the request is sent; verify the first live test in the Google Sheet.

## Product catalogue
Edit the `products` array near the top of `script.js`. Each product has:
- `id`, `name`, `category`
- `price` (number in NGN)
- `description`, `tag`

Product image placeholders are intentionally used until you add approved product photography. Add an image URL or local asset per product and replace the `productImage()` function in `script.js` with an `<img>` element.

## Before launch
- Replace sample product names/prices with confirmed stock and pricing.
- Add genuine product photography and size/colour variants.
- Add the business WhatsApp number, email and social links in `config.js`.
- Configure Apps Script and verify a test order is stored.
- For Vercel, set the project Root Directory to `carab-stitches-website/carab-stitches` and use the **Other** framework preset. The site is served as static files; Node.js is only needed for local preview or if you later add a server-side API.
- Add your delivery, returns, privacy and payment policies before accepting paid orders.

## Notes
This is a functional storefront starter, not a payment gateway. Customers submit an order request; your team confirms availability, delivery charges and payment instructions manually. Do not collect card details in this form.
