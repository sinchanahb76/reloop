# ReLoop V2

ReLoop V2 is a frontend-only demonstration of a responsible e-waste lifecycle platform built with HTML, CSS and vanilla JavaScript.

## Run

Open `reloop/index.html` directly in a browser, or serve the folder with any static server such as VS Code Live Server.

An internet connection may be required for the QRCode CDN. If it is unavailable, item tracking and QR download will show a clear fallback message.

## Demo roles

- Seller: `alex@reloop.demo` / `demo123`
- Customer: `maya@reloop.demo` / `demo123`
- Service Centre: `riya@reloop.demo` / `demo123`
- Receiver: `leo@reloop.demo` / `demo123`
- Mediator: `mohan@reloop.demo` / `demo123`
- Admin: `sam@reloop.demo` / `demo123`

## Demo storage

The app uses `localStorage` for records and `sessionStorage` for the active demo session. These are browser demonstration mechanisms, not secure production authentication or storage. Use the demo reset action in Admin settings to restore the initial sample data after confirmation.

## Disposal and recycling demo

Service Centre users can classify inspected devices as Beyond Repair with a disposal reason. Beyond Repair devices stay on the same ReLoop Item ID and are excluded from the marketplace. Mediators assign recycling centres, record handover and progress, and enter confirmed completion remarks. Sellers receive linked notification history and can track all recycling updates in Item tracking.

## Future Supabase integration

Keep UI rendering separate from data operations. Replace the functions in `app.js` that read and write `STORAGE_KEY` with repository/service methods while retaining the central `items` records and stable ReLoop Item IDs. Map users and roles to Supabase auth profiles, and move status transitions, assignment changes and certificate issuance into validated server policies or database functions.
