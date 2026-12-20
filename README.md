# Swift Bundle Market

Build a Premium Ghana Data Bundle Marketplace



Act as a senior full-stack developer, UI/UX designer, and software architect. Build a complete, professional, modern, secure, and fully responsive data bundle e-commerce website for selling MTN, Telecel, and AirtelTigo (Tigo) data bundles in Ghana.



The website must look and feel like a trusted fintech company, not a basic reseller website.



1. Branding and Design



Create a premium, clean, modern fintech-inspired design.



Design requirements:



- Professional and attractive homepage.

- Mobile-first responsive design.

- Smooth animations and transitions.

- Modern typography and consistent spacing.

- Beautiful cards with subtle shadows and rounded corners.

- Professional navigation and footer.

- Light and dark mode.

- Fast loading and optimized performance.

- Consistent brand colours without making the website look like a telecom company's official website.



Create a unique brand identity, logo concept, and colour system.



2. Homepage



Include:



- Professional hero section with a strong headline.

- Clear explanation of affordable data bundles.

- Buy Data button.

- Display MTN, Telecel and AirtelTigo network options.

- Popular data bundle packages.

- Why customers should choose us.

- How it works (3 simple steps).

- Customer testimonials.

- Frequently asked questions.

- Contact and customer support section.

- Trust and security indicators.



3. Data Bundle Shopping



Create separate sections for:



MTN Ghana



- Available data bundle packages.

- Different bundle sizes.

- Clearly displayed prices.

- Instant order processing where supported.



Telecel Ghana



- Available data bundle packages.

- Different bundle sizes.

- Clearly displayed prices.



AirtelTigo Ghana



- Available data bundle packages.

- Different bundle sizes.

- Clearly displayed prices.



Each package should display:



- Network logo.

- Data volume.

- Selling price.

- Package description.

- Buy Now button.



Allow customers to filter bundles by network, price and data volume.



Prices and packages must be dynamically managed from the admin dashboard.



4. Purchase Process



Build a simple checkout system:



1. Customer selects a network.

2. Customer selects a data bundle.

3. Customer enters the recipient's phone number.

4. Customer confirms the network, bundle and amount.

5. Customer proceeds to payment.

6. Payment is verified securely by the backend.

7. Order is submitted to the data supplier API only after confirmed payment.

8. Customer receives an order confirmation and transaction reference.



Include:



- Phone number validation.

- Order summary.

- Payment status.

- Order tracking.

- Duplicate order prevention.

- Clear error messages.

- Automatic order status updates.



5. Payment Integration



Build a secure payment architecture that supports Ghanaian payment methods.



Payment options should support:



- Mobile Money.

- MTN MoMo.

- Telecel Cash.

- AirtelTigo Money.

- Card payments where supported.



Create an integration-ready payment module with configurable payment gateways.



IMPORTANT SECURITY REQUIREMENTS:



- Never trust frontend payment status.

- Verify transactions on the backend.

- Verify payment amount, currency and transaction reference.

- Validate payment webhooks.

- Implement idempotency to prevent duplicate fulfilment.

- Never deliver data for failed, pending or unverified payments.

- Store payment logs for auditing.



6. Customer Dashboard



Allow customers to:



- Register and log in.

- View their profile.

- Purchase data bundles.

- View order history.

- Track transactions.

- View payment receipts.

- Save frequently used phone numbers.

- Contact customer support.

- Change their password.



7. Admin Dashboard



Create a powerful administrative dashboard with:



Overview



- Total sales.

- Total orders.

- Successful orders.

- Pending orders.

- Failed orders.

- Total revenue.

- Estimated profit.

- Daily, weekly and monthly sales charts.



Product Management



- Add and remove bundles.

- Edit prices.

- Enable or disable packages.

- Manage network providers.

- Set profit margins.



Order Management



- View all transactions.

- Search by phone number or reference.

- Filter orders by status.

- View payment information.

- Manually investigate failed transactions.

- Retry eligible failed fulfilment jobs safely.

- Export order reports.



Customer Management



- View customers.

- View customer order history.

- Manage customer accounts.

- Restrict suspicious accounts.



Settings



- Manage payment gateways.

- Configure supplier API.

- Manage website branding.

- Update contact details.

- Configure notifications.



8. Notifications



Integrate:



- SMS order confirmations.

- WhatsApp customer support.

- Email receipts.

- Payment notifications.

- Order completion notifications.

- Failed transaction notifications.



9. Security



Implement production-grade security:



- Secure authentication.

- Role-based access control.

- Server-side validation.

- SQL injection protection.

- XSS protection.

- CSRF protection where applicable.

- Rate limiting.

- Cloudflare integration compatibility.

- Secure API endpoints.

- Webhook signature verification.

- Environment variables for secrets.

- Database access restrictions.

- Audit logs.

- Bot and automated abuse protection.



10. Technology Stack



Use a modern and maintainable architecture:



- Frontend: React / Next.js.

- Styling: Tailwind CSS.

- Backend: Node.js.

- Database: PostgreSQL.

- Authentication: Secure session or token-based authentication.

- Charts: Recharts.

- Deployment: Vercel or suitable VPS.

- Payment: Configurable Ghana payment gateway integration.

- Data supply: Configurable third-party supplier API.



11. Important Functional Requirements



- Every button must work.

- Every form must have validation.

- No fake payment confirmations.

- No hardcoded product prices.

- No fake transaction records.

- No placeholder admin functionality.

- No exposing API keys in frontend code.

- Build reusable components.

- Implement proper loading, empty and error states.

- Use database-backed order and payment records.

- Ensure the system is ready for real customers and production deployment.



12. Final Deliverables



Build the complete working platform, including:



1. Professional customer-facing website.

2. Responsive mobile interface.

3. Customer authentication.

4. Complete purchasing system.

5. Payment integration architecture.

6. Supplier API integration architecture.

7. Customer dashboard.

8. Admin dashboard.

9. Database schema and migrations.

10. Security and validation.

11. Deployment documentation.



Do not stop after creating the homepage. Build the complete functional application.



First, establish the project architecture and database schema, then implement the application module by module. Test the complete purchasing flow, especially payment verification and data delivery, before declaring the project complete.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/771849e8-37e4-43b6-a786-be06a65bc2e2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
