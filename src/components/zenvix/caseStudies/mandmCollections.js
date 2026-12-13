/**
 * M&M Collections — extended case study.
 *
 * The top-level fields follow the same shape as every other entry in
 * portfolioData.js (card, hero, metadata, sitemap and JSON-LD all read them).
 * The `caseStudy` object holds the extra sections rendered by
 * <CaseStudySections /> on the project detail page.
 */

/**
 * @typedef {{ icon: string, title: string, items: string[] }} FeatureGroup
 */

export const mandmCollections = {
  slug: "mandm-collections",
  eyebrow: "Full-Stack E-commerce Platform",
  title: "M&M Collections",
  subtitle: "A complete fashion commerce experience, built end to end.",
  liveUrl: "https://mandmcollections.com",
  liveCtaLabel: "Visit Live Website",
  summary:
    "M&M Collections is a complete full-stack fashion e-commerce platform built for an Indian family fashion brand. It covers the whole shopping journey — discovery, variants, cart, wishlist, coupons, Razorpay checkout, order tracking, returns, cancellations and refunds — alongside a custom admin dashboard that runs products, inventory, orders, payments, customers, marketing and store settings.",
  image: "/zenvix/mandm-collections-hero.png",
  alt: "M&M Collections storefront on a laptop: the Women homepage with the headline “Everyday elegance for every woman”, festive-wear photography and a maroon delivery banner",
  tags: [
    "Full-Stack E-commerce",
    "Next.js 15",
    "MongoDB",
    "Razorpay",
    "Admin Dashboard",
    "RBAC",
    "Technical SEO",
  ],
  overview:
    "A full-stack fashion e-commerce platform for India — storefront, Razorpay payments, inventory reservation, after-sales workflows and a custom admin dashboard with role-based access.",
  routeInfo: {
    title: "Architecture Stack Focus",
    value: "Next.js · React · TypeScript · MongoDB · Razorpay",
    description:
      "Next.js App Router storefront and admin, REST Route Handlers over a service layer, MongoDB with Mongoose and transactions.",
  },
  // `stats` keeps the shared shape; the case study renders the richer `metrics` below.
  stats: [
    { value: "140+", label: "REST Endpoints" },
    { value: "22", label: "Database Models" },
    { value: "~800", label: "Automated Tests" },
  ],
  liveExperience: {
    label: "(12) — Project Summary",
    title: "More than an online store",
    summary:
      "M&M Collections is an end-to-end commerce system: a modern storefront, a custom admin dashboard, a structured REST backend on MongoDB, secure Razorpay processing, reserved inventory, after-sales workflows, role-based access, automated testing and technical SEO — all designed and engineered in-house.",
    bullets: [
      "Customers browse Women, Men, Kids and Home & Living, pay by UPI, card or net banking, and track, cancel or return orders — as members or guests.",
      "The store team runs products, stock, orders, refunds, offers and homepage content from one dashboard, with permissions matched to each role.",
      "Server-side pricing, verified payments, idempotent webhooks and transactional stock updates keep money and inventory consistent.",
    ],
    ctaLabel: "Visit mandmcollections.com",
  },

  caseStudy: {
    market: [
      { label: "Market", value: "India" },
      { label: "Currency", value: "INR (₹)" },
      { label: "Audience", value: "Women · Men · Kids · Home & Living" },
      { label: "Scope", value: "Design, frontend, backend, database, deployment" },
    ],

    metrics: [
      { value: 64, prefix: "~", suffix: "k", label: "Lines of TypeScript", note: "Approximately 64,000" },
      { value: 140, suffix: "+", label: "REST API endpoints", note: "Next.js Route Handlers" },
      { value: 22, label: "Database models", note: "MongoDB · Mongoose" },
      { value: 41, label: "Test files", note: "Vitest" },
      { value: 800, prefix: "~", label: "Automated test cases", note: "Approximately 800" },
    ],

    techStack: [
      {
        layer: "Frontend",
        icon: "deployed_code",
        items: ["Next.js 15 App Router", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Lucide Icons", "Zustand"],
      },
      {
        layer: "Backend",
        icon: "api",
        items: ["Next.js Route Handlers", "REST API", "Service-layer architecture", "Zod validation"],
      },
      {
        layer: "Data",
        icon: "mongodb",
        items: ["MongoDB", "Mongoose", "MongoDB transactions"],
      },
      {
        layer: "Security",
        icon: "lock",
        items: ["JWT (jose)", "bcrypt", "HttpOnly cookies", "Rotating refresh tokens", "Upstash Redis rate limiting"],
      },
      {
        layer: "Integrations",
        icon: "credit_card",
        items: ["Razorpay + webhooks", "Cloudinary signed uploads", "Resend email", "Google Analytics 4"],
      },
      {
        layer: "Quality & Ops",
        icon: "server",
        items: ["Vitest", "mongodb-memory-server", "Vercel", "Vercel Cron Jobs"],
      },
    ],

    /** @type {FeatureGroup[]} */
    storefront: [
      {
        icon: "storefront",
        title: "Shopping experience",
        items: [
          "Shop by Women, Men, Kids and Home & Living",
          "Nested categories and category-based discovery",
          "New Arrivals and Best Sellers",
          "Filtering, sorting and a search overlay",
          "Responsive product listing pages",
        ],
      },
      {
        icon: "tag",
        title: "Product details",
        items: [
          "Size selection and colour variants",
          "Separate image galleries per colour",
          "Size guide and real-time stock status",
          "PIN code availability checker",
          "Quick Add modal",
        ],
      },
      {
        icon: "cart",
        title: "Cart & wishlist",
        items: [
          "Cart drawer, wishlist and recently viewed",
          "Guest cart and guest wishlist",
          "Sync after login, with guest data merged into the account",
        ],
      },
      {
        icon: "ticket",
        title: "Coupons & checkout",
        items: [
          "Coupons with minimum order value and usage limits",
          "Indian address validation with state selection",
          "Six-digit PIN code validation",
          "Saved addresses and secure checkout",
        ],
      },
      {
        icon: "user",
        title: "Customer accounts",
        items: [
          "Registration, login, forgot and reset password",
          "Session management",
          "Log out of active sessions",
          "Saved addresses",
        ],
      },
      {
        icon: "package",
        title: "Orders & after-sales",
        items: [
          "Order tracking, including for guests",
          "Order cancellation",
          "Return requests with image uploads, including for guests",
          "Refund processing",
          "Verified-purchase reviews with images",
        ],
      },
      {
        icon: "sparkle",
        title: "Storefront polish",
        items: [
          "WhatsApp customer support",
          "Dynamic announcement bar and admin-controlled offers",
          "Intro animation, page transitions and route progress",
          "Privacy, Terms, Shipping and Returns & Refund policies",
        ],
      },
    ],

    /** @type {FeatureGroup[]} */
    admin: [
      { icon: "chart", title: "Dashboard analytics", items: ["Dashboard overview", "Sales analytics", "Order analytics"] },
      {
        icon: "tag",
        title: "Products",
        items: ["Create, edit and delete", "Bulk product actions", "Product variants", "Cloudinary image uploads"],
      },
      {
        icon: "folder_tree",
        title: "Categories",
        items: ["Hierarchical, nested structure", "Category reordering", "Category attributes"],
      },
      {
        icon: "layers",
        title: "Inventory",
        items: ["Stock adjustments", "Stock movement ledger", "Low-stock thresholds", "Inventory tracking"],
      },
      { icon: "clipboard", title: "Orders", items: ["Status updates", "Bulk status changes", "Internal order notes"] },
      {
        icon: "credit_card",
        title: "Payments & refunds",
        items: ["Payment management", "Razorpay refund processing", "Refund status tracking"],
      },
      {
        icon: "refresh",
        title: "Returns & cancellations",
        items: ["Return inspection workflow", "Cancellation management", "Refunds issued after inspection"],
      },
      {
        icon: "users",
        title: "Customers & marketing",
        items: ["Customer management", "Coupons and offers", "Review moderation"],
      },
      {
        icon: "layout",
        title: "Homepage CMS",
        items: ["Banner management", "Featured sections", "Section reordering", "Dynamic storefront content"],
      },
      {
        icon: "bell",
        title: "Notifications",
        items: ["Live admin notifications", "Browser desktop notifications", "Unread notification count"],
      },
      {
        icon: "verified_user",
        title: "Administration & security",
        items: [
          "Owner, Manager and Staff roles",
          "26 fine-grained permissions",
          "Audit logs and admin session management",
          "Store and shipping settings",
        ],
      },
    ],

    architecture: [
      {
        layer: "Customer layer",
        icon: "storefront",
        items: ["Storefront", "Product discovery", "Shopping cart", "Checkout", "Customer account", "Order tracking"],
      },
      {
        layer: "Application layer",
        icon: "deployed_code",
        items: ["Next.js App Router", "React components", "Zustand state", "REST Route Handlers", "Service layer", "Zod validation"],
      },
      {
        layer: "Data layer",
        icon: "mongodb",
        items: ["MongoDB", "Mongoose", "22 models", "Transactions"],
      },
      {
        layer: "External integrations",
        icon: "globe",
        items: ["Razorpay", "Cloudinary", "Resend", "Upstash Redis", "Google Analytics 4"],
      },
      {
        layer: "Background processing",
        icon: "clock",
        items: ["Vercel Cron Jobs", "Order expiry", "Refund retries", "Media cleanup"],
      },
    ],

    security: [
      {
        icon: "credit_card",
        key: "payment-integrity",
        title: "Payment integrity",
        body: "Prices are calculated on the server from database values; client-side amounts are never trusted. Razorpay signatures are verified and the paid amount and currency are re-checked.",
      },
      {
        icon: "refresh",
        key: "idempotent-webhooks",
        title: "Idempotent webhooks",
        body: "Every Razorpay webhook event is stored by its event ID, so a duplicate delivery can never process the same order twice.",
      },
      {
        icon: "clock",
        key: "inventory-reservation",
        title: "Inventory reservation",
        body: "Stock is reserved for 30 minutes during checkout. Expired reservations are released automatically — after the job confirms the payment status with Razorpay — to help prevent overselling.",
      },
      {
        icon: "mongodb",
        key: "database-reliability",
        title: "Database reliability",
        body: "MongoDB transactions and atomic operations keep order and inventory updates consistent with each other.",
      },
      {
        icon: "key",
        key: "authentication",
        title: "Authentication & protection",
        body: "JWT authentication in HttpOnly cookies with rotating refresh tokens, bcrypt password hashing, Upstash Redis rate limiting and brute-force protection on admin login.",
      },
      {
        icon: "code",
        key: "security-headers",
        title: "Security headers",
        body: "X-Frame-Options, CSP frame-ancestors, X-Content-Type-Options: nosniff and a Permissions-Policy header.",
      },
      {
        icon: "flag",
        key: "live-mode-guard",
        title: "Live-payment safety flag",
        body: "A RAZORPAY_ALLOW_LIVE flag must be set explicitly, preventing accidental activation of live payment mode.",
      },
      {
        icon: "server",
        key: "background-jobs",
        title: "Automated background jobs",
        body: "Scheduled Vercel Cron Jobs handle order expiry, refund retries and media cleanup.",
      },
    ],

    payment: {
      methods: [
        { icon: "smartphone", label: "UPI" },
        { icon: "credit_card", label: "Debit & credit cards" },
        { icon: "globe", label: "Net banking" },
      ],
      flow: [
        { title: "Server-priced order", body: "Totals are computed on the server from database prices and coupon rules." },
        { title: "Razorpay checkout", body: "The customer pays by UPI, card or net banking, with retry if a payment fails." },
        { title: "Signature verification", body: "The payment signature, amount and currency are verified before the order is confirmed." },
        { title: "Idempotent webhook", body: "Webhook events are recorded by event ID so the order is processed exactly once." },
        { title: "Status tracking", body: "Payment status is tracked for every order and managed from the dashboard." },
      ],
    },

    inventory: {
      reservation: [
        { title: "Checkout begins", body: "Stock for each line item is reserved." },
        { title: "30-minute hold", body: "The reservation keeps the stock from being sold to anyone else." },
        { title: "Payment confirmed", body: "The order is confirmed and stock is committed in a transaction." },
        { title: "Or the hold expires", body: "A cron job checks the payment status with Razorpay before releasing the stock." },
      ],
      afterSales: [
        { title: "Cancellation", body: "Customers can cancel orders; the team manages cancellations from the dashboard." },
        { title: "Return request", body: "Members and guests request returns with image uploads." },
        { title: "Inspection", body: "Returned items go through an inspection workflow in the admin." },
        { title: "Refund", body: "Refunds are processed through Razorpay, tracked, and retried automatically if they fail." },
      ],
    },

    seo: {
      items: [
        { title: "Dynamic sitemap.xml", body: "Generated dynamically so new category and product pages are discoverable." },
        { title: "robots.txt", body: "Tells crawlers what to index and where the sitemap lives." },
        { title: "Page-specific metadata", body: "Unique titles and descriptions for every page." },
        { title: "Open Graph & share images", body: "Rich previews when products and pages are shared." },
        {
          title: "JSON-LD structured data",
          body: "OnlineStore, WebSite, BreadcrumbList and ContactPoint schemas describe the business and its page hierarchy.",
        },
        { title: "Local SEO", body: "Targets Alappuzha, Kerala and India." },
        { title: "Category introductions", body: "Introductory copy on category pages gives search engines context for each range." },
      ],
      schemas: ["OnlineStore", "WebSite", "BreadcrumbList", "ContactPoint"],
    },

    challenges: [
      {
        challenge: "Tampered prices from the browser",
        solution:
          "Totals are calculated on the server from database prices; Razorpay signatures, amounts and currency are verified before an order is confirmed.",
      },
      {
        challenge: "Duplicate webhook deliveries",
        solution: "Each Razorpay event is stored by its event ID, making webhook processing idempotent.",
      },
      {
        challenge: "Overselling during checkout",
        solution:
          "A 30-minute inventory reservation, transactional stock updates, and a cron job that checks Razorpay before releasing expired holds.",
      },
      {
        challenge: "Losing guest shoppers at login",
        solution: "Guest carts and wishlists are merged into the customer account and synchronised after sign-in.",
      },
      {
        challenge: "Giving staff the right level of access",
        solution: "Owner, Manager and Staff roles over 26 fine-grained permissions, with audit logs and admin session management.",
      },
      {
        challenge: "Accidentally taking live payments",
        solution: "Live Razorpay mode stays off unless the RAZORPAY_ALLOW_LIVE flag is set explicitly.",
      },
      {
        challenge: "Refunds that fail mid-way",
        solution: "Refund status is tracked and failed refunds are retried by a scheduled background job.",
      },
    ],
  },
};
