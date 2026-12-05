/* =========================================================
   Case studies: content for the case-study viewer.
   Each entry drives the Figma-template viewer (screens) and
   the written case study. Edit the text here; no HTML needed.
   ========================================================= */
window.CASE_STUDIES = {

  starbucks: {
    num: '01',
    title: 'Starbucks',
    subtitle: 'Heuristic evaluation & concept screens',
    category: 'UX research',
    accent: '#00704a',
    frame: 'phone',
    url: 'Figma prototype · Starbucks concept',
    concept: 'Self-initiated concept · not affiliated with Starbucks',
    lead: 'An audit of a coffee-ordering journey against Nielsen’s ten usability heuristics, turned into three concept screens that make rewards, customisation and pickup easier to follow.',
    meta: [
      ['Role', 'UX research & UI design'],
      ['Platform', 'Mobile app (iOS / Android)'],
      ['Method', 'Heuristic evaluation'],
      ['Deliverable', '3 high-fidelity screens']
    ],
    screens: [
      ['01.webp', 'Home: rewards progress, pickup or delivery, seasonal pick'],
      ['02.webp', 'Customise drink: size, milk, shots and sweetness on one screen'],
      ['03.webp', 'Order tracking: a live countdown and clear pickup steps']
    ],
    overview: 'Ordering coffee should take seconds, but it’s easy for an app to hide the important parts: how close you are to a free drink, what you can change about your order and when it will actually be ready. I walked through the full order journey, scored each step against Nielsen’s heuristics, and redesigned the three screens where the issues clustered.',
    problems: [
      ['Visibility of system status', 'After paying, the order status read like a receipt. There was no sense of time and no clear next step.'],
      ['Recognition over recall', 'Customisation was split across several sheets, so people had to remember what they’d already chosen.'],
      ['Aesthetic & minimalist design', 'Promotions competed with the core “order a drink” action on the home screen.']
    ],
    goals: [
      'Put rewards progress and the order mode (pickup or delivery) above the fold',
      'Keep every customisation choice visible on a single screen, with the price always in view',
      'Show order progress as time, not as a status code'
    ],
    process: [
      ['Walkthrough', 'Mapped the order journey screen by screen.'],
      ['Heuristic audit', 'Scored each step against the 10 heuristics and rated severity.'],
      ['Prioritise', 'Grouped issues and picked the three screens with the most impact.'],
      ['Design in Figma', 'Wireframes, then high-fidelity screens with auto layout and components.'],
      ['Prototype', 'Linked the flow in Figma to test the order path end to end.']
    ],
    decisions: [
      ['01.webp', 'Rewards you can read at a glance', 'A progress bar and “30 more points to your next free drink” replace a bare points number, so the goal is obvious. Pickup or delivery and the nearest store sit right below, before any browsing.'],
      ['02.webp', 'Every choice on one screen', 'Size, milk, espresso shots and sweetness are segmented controls on a single page. Selected states use the brand green, and “Add to order · ₹355” stays pinned to the bottom.'],
      ['03.webp', 'Progress you can feel', 'A ring countdown (“6 min”) and a three-step timeline show where the order is. “I’m here, let the barista know” turns arrival into one tap.']
    ],
    palette: [['#1d3932', 'House green'], ['#00704a', 'Accent green'], ['#cba258', 'Rewards gold'], ['#f1f0ec', 'Warm white']],
    type: ['Serif display', 'for headings and prices', 'Sans serif', 'for labels and body'],
    outcome: 'The concept shortens the path from opening the app to a customised drink, and replaces uncertainty after payment with a clear countdown. Doing a structured audit first meant every visual change could be traced back to a specific usability issue.',
    learnings: [
      'Severity ratings help decide what to redesign first.',
      'Time is the most useful status for anyone waiting on an order.',
      'Pinned primary actions reduce scrolling on long option screens.'
    ]
  },

  biryani: {
    num: '02',
    title: 'Biryani Aura',
    subtitle: 'Food-ordering app redesign',
    category: 'UI design',
    accent: '#7c1f1a',
    frame: 'phone',
    url: 'Figma prototype · Biryani Aura',
    lead: 'A warm, appetising ordering app for a biryani restaurant: from splash screen to OTP login, filtering the menu, choosing a spice level and paying in a few taps.',
    meta: [
      ['Role', 'UI/UX design'],
      ['Platform', 'Mobile app'],
      ['Scope', 'End-to-end ordering flow'],
      ['Deliverable', '13 high-fidelity screens']
    ],
    screens: [
      ['01.webp', 'Splash: brand first, one clear “Get started”'],
      ['02.webp', 'Login with a mobile number and one-time code, or continue as guest'],
      ['03.webp', 'Home: delivery address, search and the full menu'],
      ['04.webp', 'Home with the Veg filter on'],
      ['05.webp', 'Home with the Non-veg filter on'],
      ['06.webp', 'Dish: Kashmiri Mutton Biryani with spice level and quantity'],
      ['07.webp', 'Dish: Chicken Biryani'],
      ['08.webp', 'Dish: Hyderabadi Biryani'],
      ['09.webp', 'Checkout: address, bill summary and payment methods'],
      ['10.webp', 'Net banking: popular banks first, then the full list'],
      ['11.webp', 'Payment successful, with live order progress'],
      ['12.webp', 'Profile: details, payments and order history'],
      ['13.webp', 'Aura Help: chat support with quick replies']
    ],
    overview: 'Food apps often feel generic: the same grid, the same buttons, whatever the food. Biryani Aura is built around one dish, so I designed it to feel like the restaurant itself, with a deep maroon and saffron palette, large food photography, and a flow that gets you from craving to checkout without detours.',
    problems: [
      ['Choice without direction', 'Long menus make it hard to find a dish quickly, especially for vegetarian guests.'],
      ['Friction at login', 'Passwords and long sign-up forms stop people before they reach the menu.'],
      ['Anxiety after paying', 'Without clear status, people don’t know if the order went through or when it will arrive.']
    ],
    goals: [
      'Get a returning guest from opening the app to paying in under a minute',
      'Make Veg and Non-veg filtering one tap, with clear food-type markers',
      'Reassure at every step after payment: status, time and help'
    ],
    process: [
      ['Understand', 'Looked at how people order biryani: favourites, spice preference, delivery time.'],
      ['User flow', 'Mapped splash → login → browse → dish → checkout → track.'],
      ['Wireframes', 'Low-fidelity layouts for the 13 screens in Figma.'],
      ['Visual design', 'Brand palette, type pairing, food cards and icon set as components.'],
      ['Prototype', 'Clickable Figma prototype with filter states and the payment flow.']
    ],
    decisions: [
      ['04.webp', 'Filters that change the whole menu', 'All, Veg and Non-veg chips sit under search. Every card carries the standard veg or non-veg marker, a rating and a quick-add button, so you can order straight from the list.'],
      ['06.webp', 'A dish page that sells', 'The photo takes the top half of the screen. Rating, cooking time and “Dum cooked” are small chips; spice level is a three-way choice; quantity and “Add to order · ₹1000” share the sticky footer.'],
      ['11.webp', 'Calm after checkout', '“Your biryani is on the dum.” confirms payment in the brand’s voice, and a Paid → Cooking → On the way tracker with “Arriving in 30–40 min” answers the next question before it’s asked.']
    ],
    palette: [['#7c1f1a', 'Aura maroon'], ['#dc941d', 'Saffron'], ['#fbf3ea', 'Rice cream'], ['#2a1512', 'Clove brown']],
    type: ['Serif display', 'for dish names and headlines', 'Sans serif', 'for prices, labels and body'],
    outcome: 'A complete, consistent ordering flow of 13 screens built from shared Figma components: food cards, chips, steppers and sticky action bars. The restaurant’s character comes through in colour and copy, while the layout stays familiar enough that nobody has to learn it.',
    learnings: [
      'Brand voice in microcopy (“on the dum”) makes routine screens memorable.',
      'Reusable components kept 13 screens consistent and fast to change.',
      'Designing the empty, filtered and success states is as important as the happy path.'
    ]
  },

  amg: {
    num: '03',
    title: 'AMG Coffee',
    subtitle: 'Café ordering website redesign',
    category: 'UI design',
    accent: '#e9a55a',
    frame: 'browser',
    url: 'Figma prototype · AMG Coffee',
    lead: 'A dark, warm web experience for a café: browse coffee, snacks and desserts, then check out in three clear steps (cart, location and payment).',
    meta: [
      ['Role', 'UI/UX design'],
      ['Platform', 'Responsive website (desktop)'],
      ['Scope', 'Menu to order confirmation'],
      ['Deliverable', '8 high-fidelity screens']
    ],
    screens: [
      ['01.webp', 'Home: “What’s your favourite coffee?” with search and today’s picks'],
      ['02.webp', 'Menu: Coffee'],
      ['03.webp', 'Menu: Snacks'],
      ['04.webp', 'Menu: Desserts'],
      ['05.webp', 'Cart: step 1 of 3, with an order summary'],
      ['06.webp', 'Delivery location: step 2, on a map'],
      ['07.webp', 'Secure payment: step 3, Cash, Card or UPI'],
      ['08.webp', 'Order confirmed: “Your order is brewing.”']
    ],
    overview: 'Café websites tend to be either a static menu image or a cluttered delivery page. For AMG Coffee I wanted the feeling of walking into the café at night: a dark espresso background, warm caramel highlights and photography that does the talking, combined with an ordering flow that always shows where you are.',
    problems: [
      ['Static menus', 'A menu you can’t filter, size or add from forces people elsewhere to order.'],
      ['Hidden totals', 'Discounts and the final price often appear only at the last step.'],
      ['Unclear checkout', 'Without visible steps, people don’t know how much is left to do.']
    ],
    goals: [
      'Let people order straight from the menu: size, quantity and add to cart on each card',
      'Keep a live order summary visible through the whole checkout',
      'Make the checkout a predictable three-step journey'
    ],
    process: [
      ['Research', 'Compared café and food-delivery sites for menu and checkout patterns.'],
      ['Information architecture', 'Home, Menu, My Order and History as the main navigation.'],
      ['Wireframes', 'Desktop layouts for the menu grid and the checkout.'],
      ['UI in Figma', 'Dark theme, caramel accent, serif + italic display type, components.'],
      ['Prototype', 'Linked the tabs, cart steps and payment states.']
    ],
    decisions: [
      ['02.webp', 'A menu that is also the order form', 'Each card has the photo, price, a one-line description, a Small/Large toggle, a quantity stepper and “Add to cart”. Coffee, Snack and Dessert tabs switch categories without leaving the page.'],
      ['05.webp', 'Always know the total', 'A cream order-summary card stays on the right through every checkout step, showing items, discount (−₹25.70) and the grand total (₹364.30) next to the next action.'],
      ['07.webp', 'Three steps, clearly numbered', 'Cart → Location → Payment sits under each title, with completed steps ticked. Payment methods are large, single-choice rows, and the selected one is outlined in caramel.']
    ],
    palette: [['#12100e', 'Espresso'], ['#2c2218', 'Roast'], ['#e9a55a', 'Caramel'], ['#f4eee6', 'Milk foam']],
    type: ['Serif + italic', 'for headlines (“Our menu”)', 'Sans serif', 'for prices, buttons and labels'],
    outcome: 'An eight-screen desktop flow where browsing and ordering are the same action. Pairing a dark palette with a single warm accent keeps attention on the food and the next step, and the persistent summary removes surprises at payment.',
    learnings: [
      'A dark UI needs a single, strong accent to guide the eye.',
      'Persistent summaries build trust during checkout.',
      'Consistent card anatomy makes a large menu easy to scan.'
    ]
  },

  dotkey: {
    num: '04',
    title: 'Dot & Key',
    subtitle: 'Skincare store concept',
    category: 'E-commerce',
    accent: '#e8457a',
    frame: 'browser',
    url: 'Figma prototype · Dot & Key concept',
    concept: 'Concept redesign · not affiliated with Dot & Key',
    lead: 'A playful, fruit-powered storefront concept for a skincare brand, from a juicy home page to a clear product page and a bag that feels like a finished routine.',
    meta: [
      ['Role', 'UI/UX design'],
      ['Platform', 'E-commerce website (desktop)'],
      ['Scope', 'Home, product page and bag'],
      ['Deliverable', '3 high-fidelity screens']
    ],
    screens: [
      ['01.webp', 'Home: “Skincare, but make it juicy.” and shop by concern'],
      ['02.webp', 'Product page: Strawberry Dew Tinted Sunscreen'],
      ['03.webp', 'Your bag: items, coupon and order summary']
    ],
    overview: 'Skincare shoppers usually arrive with a problem (dullness, dryness, sun care) rather than a product name. This concept puts concerns first, lets the bright product packaging set the tone, and keeps the path from discovery to bag short and reassuring.',
    problems: [
      ['Product-first navigation', 'Shoppers who think in skin concerns have to translate them into product types.'],
      ['Dense product pages', 'Price, size, ingredients and usage compete for attention.'],
      ['Checkout doubt', 'Totals, coupons and delivery costs are often unclear until the end.']
    ],
    goals: [
      'Let shoppers start from a concern or a category in one click',
      'Make the product page scannable: price, size and “Add to bag” first, details in accordions',
      'Show savings and the total clearly in the bag'
    ],
    process: [
      ['Audit', 'Reviewed how skincare stores organise products and concerns.'],
      ['Moodboard', 'Fruit, colour and packaging as the visual starting point.'],
      ['Wireframes', 'Home, product and bag layouts at desktop size.'],
      ['UI in Figma', 'Pink accent, soft pastel category tiles, serif headlines, components.'],
      ['Prototype', 'Connected the shopping path from home to bag.']
    ],
    decisions: [
      ['01.webp', 'Shop by concern, not just by category', 'Concern chips (Dullness, Dryness, Sun care, Barrier repair) sit under the hero, next to four colour-coded category tiles that echo the product packaging.'],
      ['02.webp', 'A product page in the right order', 'Badges (Bestseller, SPF 50), name, price incl. taxes, size and “Add to bag” come first. What it does, Key ingredients and How to use fold into accordions below.'],
      ['03.webp', 'A bag that confirms the routine', 'A three-step progress bar, editable quantities and a dark order-summary card with the coupon field, discount and total. “Your routine is complete” turns the bag into positive feedback.']
    ],
    palette: [['#e8457a', 'Strawberry'], ['#2a1523', 'Plum ink'], ['#f4a43a', 'Vitamin C'], ['#fff9f4', 'Cream']],
    type: ['Serif display', 'for headlines and product names', 'Sans serif', 'for navigation, prices and body'],
    outcome: 'A concept storefront that matches the brand’s playful packaging while keeping the shopping path clear. Leading with concerns shortens discovery, and the structured product page and bag remove most of the usual checkout uncertainty.',
    learnings: [
      'Packaging colours can become a navigation system.',
      'Progressive disclosure (accordions) keeps product pages calm.',
      'Small positive messages in the bag encourage completion.'
    ]
  }
};
