// Marketing-site copy, English. One file per language, same keys in each;
// tools/site/pages.cjs refuses to write a page while any language is missing
// a key the English table has.
//
// Values are HTML (they may carry <b>, <code>, &amp;). {email} becomes the
// contact mailto, wrapped for Cloudflare; {privacy} on Home is the policy URL.
// Attribute values (title, description, alt) are plain text and escaped on
// output.
//
// Button and screen names quoted here must match the app's own dictionary
// (src/i18n/<lang>.js), so the instructions read like the screen.
module.exports = {
  name: 'English',
  ogLocale: 'en_GB',
  menu: { label: 'Language' },
  brandLabel: "Stack'd Development Studio, home",
  nav: { label: "Site", studio: "Studio", support: "Support", get: "Get the app" },
  footer: {
    about: "About", questions: "Questions", home: "Home",
    label: 'Legal', privacy: 'Privacy Policy', terms: 'Terms of Use', support: 'Support', contact: 'Contact',
    trademark: "Google Play and the Google Play logo are trademarks of Google LLC. App Store and the Apple logo are trademarks of Apple Inc. Stack'd Finance is not affiliated with, endorsed by, or certified by any bank or financial institution."
  },
  ogAlt: "Stack'd Finance on a phone, showing a total balance and wallet cards, beside the headline: money tracking that never leaves your phone.",

  // The studio's home page: both apps, what they are good at, how we work.
  home: {
    title: "Stack'd Development Studio",
    description: "Stack'd Development Studio makes two apps for the things you keep track of: Stack'd Finance, for your money, and Stack'd Minimalist, for your tasks, notes and meetings. No ads and no tracking.",
    hero: {
      h1: 'Two apps for the things you <em>keep track of</em>.',
      lede: "Finance, for your money. Minimalist, for your tasks, notes and meetings. Both made by Stack'd Development Studio, an independent software studio.",
      finance: 'See Finance',
      minimalist: 'See Minimalist'
    },
    finance: {
      lede: 'Money tracking that stays on your phone.',
      points: ['Wallets, budgets, repeating payments and a loan simulator', 'Reads bank statements as CSV, camt.053 or MT940', 'Home Screen widgets, five languages, no account'],
      more: 'About Finance'
    },
    minimalist: {
      lede: 'Boards, tasks, notes and meetings in one quiet place.',
      points: ['Add, change or finish a task by saying it or typing it', 'Every open task from every board, day by day', 'Boards you can share, the same on every device'],
      more: 'About Minimalist'
    },
    can: {
      h2: 'What the studio can do',
      intro: 'Two very different apps, built on the same few abilities.',
      items: [
        { h: 'On the screens you already use', p: 'Finance runs on iPhone and Android. Minimalist runs on the web, with iPhone and Windows on the way.' },
        { h: 'Works without a connection', p: 'Both apps open and save offline. Nothing waits for a server before it lets you write something down.' },
        { h: 'Sync and sharing, only if you want them', p: 'Minimalist has an optional account that keeps your devices the same and lets you share a board. Finance has no account at all.' },
        { h: 'Say it, or type it', p: '“Add call the dentist to Personal for Friday at 3 pm.” Minimalist works the sentence out on the device and shows you a card before it saves.' },
        { h: 'Real file formats', p: 'CSV, Excel, Word and PDF out of Minimalist. CSV in and out of Finance, plus the bank standards camt.053 and MT940.' },
        { h: 'A lock that stays with you', p: "Finance can ask your phone to confirm it is you before it opens, and Minimalist's iPhone and Windows apps will too. Your face and your finger never leave the device." }
      ]
    },
    studio: {
      h2: 'How we work',
      body: "Stack'd Development Studio is an independent software studio. We build each app the way we would want our own tools built.",
      principles: [
        { b: 'No ads, no tracking', p: 'Neither app shows adverts or measures what you do in it.' },
        { b: 'Your data can leave', p: 'Both apps export what you put in them to files that other programs open.' },
        { b: 'Finished work', p: 'Light and dark, the edges of the screen, the place you had scrolled to: small details get the same care as the big features.' }
      ]
    }
  },

  // Stack'd Minimalist's page. Screen and button names must match the app.
  minimalist: {
    title: "Stack'd Minimalist: tasks, notes and meetings",
    description: "Stack'd Minimalist keeps boards, tasks, notes and meetings in one quiet place. It works offline and without an account, and an optional one keeps your devices the same.",
    ogAlt: "Stack'd Minimalist: the list of open tasks on a phone, next to a board on a computer.",
    hero: {
      h1: 'Everything you have to do, <em>in one quiet place</em>.',
      lede: "Stack'd Minimalist keeps your boards, tasks, notes and meetings together. It opens on what is still open, day by day, and it works without a connection and without an account.",
      imgAlt: 'The All open tasks screen: open tasks from every board, grouped under Today, Tomorrow and later days.'
    },
    web: 'Open the web app',
    soon: 'Coming soon to the App Store and the Microsoft Store.',
    english: 'The app is in English for now.',
    deskAlt: 'A board called Work on a computer, with its cards in three columns: Backlog, In progress and Done.',
    app: {
      h2: 'Small on the surface.',
      intro: 'Four things, tasks, notes, meetings and boards, and one button that adds any of them.',
      items: [
        { h: 'Boards', p: 'See a board as a list or as columns you name yourself. Cards take a due date, a priority, labels, subtasks and a description with lists.' },
        { h: 'All open tasks', p: 'Every task that is not done, from every board, under the day it is due. What is overdue comes first.' },
        { h: 'Say it, or type it', p: '“Move buy milk to Shopping and make it high priority.” The app shows what it understood, and nothing changes until you agree.' },
        { h: 'Notes', p: 'Plain notes with bold, bullets and numbers, sorted into folders.' },
        { h: 'Meetings', p: 'Record a meeting or bring a transcript you already have, and keep it next to the tasks that came out of it.' },
        { h: 'Shared boards', p: 'Invite up to nine people to a board by email. Everyone edits its cards, and you decide who stays.' },
        { h: 'Import and export', p: 'Bring tasks in from CSV, Excel, JSON or XML, and check them before anything is added. Export to the same formats, to PDF or to Word.' },
        { h: 'Repeats and reminders', p: 'Every day, week, month or year: finish a task and the next one is ready. Reminders come from your own device; on the web, while the app is open.' }
      ]
    },
    screens: {
      h2: 'Three screens you will know by heart.',
      items: [
        { alt: 'The All open tasks screen in the light theme.', title: 'What is open', caption: 'Every board in one list, by day.' },
        { alt: 'A board called Work as a list, with due dates, priorities and labels on its tasks.', title: 'A board', caption: 'As a list, or as columns.' },
        { alt: 'A card with the task Call the dentist, its board, column, priority and due date, above the sentence it was made from.', title: 'Say or type', caption: 'Check the card, then add it.' }
      ]
    },
    privacy: {
      h2: 'Where your things are kept.',
      intro: 'The short version. The long one is the <a href="{privacy}">privacy policy</a>.',
      items: [
        { h: 'Without an account', p: 'Everything stays on the device you use. Our server stores none of it.' },
        { h: 'With an account', p: 'Your boards, tasks, notes and meetings are also kept on our server, in the European Union, so your devices stay the same. Recordings never are.' },
        { h: 'Either way', p: 'No ads, no analytics, no tracking. You can export everything, and deleting the account deletes what the server holds.' }
      ]
    },
    faqH: 'Questions',
    faq: [
      { q: 'What does it cost?', a: 'Boards, tasks, notes, reminders, sync and shared boards are free.' },
      { q: 'Do I need an account?', a: 'No. Without one, the app keeps everything on your device. An account is for using it on more than one device or sharing a board. You sign in with a code we send by email, so there is no password. Accounts are for people aged 18 or over.' },
      { q: 'Does it work offline?', a: 'Yes. You can read, add and change everything without a connection. With an account, the changes reach your other devices when you are back online.' },
      { q: 'Which devices does it run on?', a: 'Any recent browser on a computer or a phone. The iPhone app and the Windows app are coming to the App Store and the Microsoft Store.' },
      { q: 'How do I bring my tasks from another app?', a: 'Export them there as CSV, Excel, JSON or XML, then use Import in the app. You match the columns and see every task before it is added.' },
      { q: 'How do I delete my account?', a: 'In the app, under Settings › Account. If you cannot open the app, follow <a href="{deletion}">these steps</a>.' },
      { q: 'How do I get help?', a: 'Write to {email} and a person will reply.' }
    ]
  },

  // Stack'd Finance's page (the site's home until 1.5.0).
  finance: {
    title: "Stack'd Finance: money tracking that stays on your phone",
    description: "Stack'd Finance is a privacy-first personal finance tracker. No accounts and no tracking: every wallet, log and budget stays on your device, and it leaves only when you export it or back it up yourself.",
    hero: {
      eyebrow: "Stack'd Finance · personal finance tracker",
      h1: 'Money tracking that <em>stays on your phone</em>.',
      lede: "Stack'd Finance keeps every wallet, every log and every budget on your device. There is no account to create and no cloud to sync with. Nothing you record goes online: it leaves the phone only when you export it or back it up yourself.",
      play: 'Get it on Google Play',
      ios: "Download on the App Store",
      facts: ['<b>0</b> accounts or trackers', '<b>5</b> languages', '<b>CSV</b> in and out, always', '<b>Worldwide</b> on both stores'],
      imgAlt: "Stack'd Finance home screen: total balance of €28,110.91, a balance chart, wallet cards for Main Bank and Revolut, and the latest transactions."
    },
    app: {
      eyebrow: "What's inside",
      h2: 'Built from the ledger up.',
      intro: "A balance in Stack'd Finance is never a number someone typed in. It is the sum of the logs behind it, recomputed every time, so what you see always matches what you recorded.",
      items: [
        { h: 'Wallets and logs', p: "Bank, card, cash, savings, credit card, investment: two wallets on the free plan, as many as you keep in real life with Stack'd Pro, each in its own currency. Log an expense, an income or a transfer between two wallets in a few taps, with a note and tags." },
        { h: 'Repeating logs', p: 'Rent, salary, subscriptions: set a schedule once and the whole series is written out ahead of time. Edit one occurrence, this and future ones, or the entire series.' },
        { h: 'Goals', p: 'A monthly budget per category. The Goals tab shows what is already spent, what is still committed by repeating logs, and how the month will end up, not only how it looks today.' },
        { h: 'Debt simulator', p: 'Enter an amount, a rate and a duration and read the full amortization schedule: every instalment, its interest share and the remaining principal. Link a loan to its repeating payment and progress tracks itself.' },
        { h: 'Bank statement import', p: "Drop in a statement as <code>CSV</code>, <code>camt.053</code> or <code>MT940</code>. Stack'd Finance maps the columns, skips what you already logged, pairs transfers between your own wallets and shows a review before anything is saved. The file itself is never kept." },
        { h: "Home, your way", p: "Compose Home from nine widget types: latest logs, account balances, income versus expense, top categories, budgets, savings rate, 50/30/20 and more. Drag along a chart to read any day or month, and shake the phone to hide every amount." },
        { h: "Widgets on your phone", p: "Balances, income versus expenses, categories, budgets, upcoming payments and your balance curve, right on the iPhone or Android Home Screen, plus a quick add for an expense, an income or a transfer. When balances are hidden, the widgets hide them too." },
        { h: "Smart Insights", p: "A tab of short notes drawn from your own logs: a budget running ahead of the month, a category that grew, a payment due this week. Each one opens the screen it is about, and all of it is worked out on the phone." }
      ]
    },
    pricing: {
      eyebrow: 'What it costs',
      h2: 'Free to use, one thing to buy.',
      intro: 'Nothing is rented from us and nothing expires. The free plan is the whole app on a smaller scale; the one paid upgrade is shown, with its price, inside the app before you buy.',
      items: [
        { h: 'Free', p: 'Up to two wallets and the categories the app ships with. Everything else is there: repeating logs, goals, the debt simulator, statement import, widgets, CSV export and import, five languages, light and dark.' },
        { h: "Stack'd Pro", p: 'A one-time purchase, billed once by Google or Apple at the price shown in the app. It lifts both free limits for good: as many wallets as you need, and categories of your own. It is not a subscription and never renews, and you can restore it on any device signed in to the same store account.' }
      ]
    },
    screens: {
      eyebrow: 'The screens',
      h2: 'Quiet by design.',
      intro: 'Low colour, large numbers, one thing per screen. Light and dark themes, and the interface in English, French, Italian, Spanish or Portuguese.',
      items: [
        { alt: 'History screen listing transactions grouped by day, with amounts, categories and wallets.', title: 'History', caption: 'Every log, filterable by wallet, category, tag and period.' },
        { alt: "Smart Insights screen: short notes about this month’s spending, budgets and upcoming payments.", title: "Smart Insights", caption: "What changed this month, one line each." },
        { alt: 'Loan result screen: €18,000 at 4.05% over 5 years gives a €331.90 monthly payment, €1,914.23 total interest, 60 instalments.', title: 'Debt', caption: 'Simulate a loan before signing it, then track the real one.' },
        { alt: 'The same home screen in the light theme.', title: 'Light and dark', caption: 'Pick a theme, or let it follow the system.' }
      ]
    },
    privacy: {
      eyebrow: 'Privacy',
      h2: 'Nothing leaves, unless you say so.',
      intro: 'The app works offline and the only copy of your data is the one on your device. This is the list from our <a href="{privacy}">privacy policy</a>.',
      listLabel: 'What the app does not do',
      nots: [
        'No user accounts or registration',
        'No cloud sync of your own data',
        'No uploading of imported files',
        'No analytics or usage tracking',
        'No advertising or ad identifiers',
        'No data sharing with anyone'
      ],
      rights: [
        { eyebrow: "Access and portability", h: "Back up and export everything", p: "Backup saves your whole ledger as one file, on iCloud Drive or on the phone, when you tap Back up now or once a day, and restores it in one step. Every record also leaves as plain CSV that opens in any spreadsheet." },
        { eyebrow: 'Rectification', h: 'Edit any record, any time', p: 'Nothing is locked after saving. Change a log, an account or a budget and every derived figure follows.' },
        { eyebrow: 'Erasure', h: 'Factory reset, and it is gone', p: 'Delete one record or erase everything from Settings. Since no copy exists elsewhere, no one, including us, can bring it back. Keep your CSV backups safe.' }
      ]
    },
    how: {
      h2: "How it is made",
      body: 'Most finance apps ask for your bank login on day one and pay for themselves with your data. We think a tracker should be a private notebook with very good arithmetic, so that is what we make.',
      principles: [
        { b: 'Local first', p: 'Every feature, including statement import and loan schedules, runs on the phone, offline.' },
        { b: 'Honest numbers', p: 'Balances are computed from logs, never stored. Loan maths runs in whole cents, so a schedule adds up to the cent.' },
        { b: 'Open formats', p: 'CSV export and import of everything, plus the bank standards camt.053 and MT940. Your data is never trapped.' },
        { b: 'Finished work', p: 'Five languages, light and dark, native Android and iOS. Small details, like the safe area and the scroll position, get the same care as the big ones.' }
      ]
    },
    contact: { h: 'Questions, ideas, a bug?', p: 'Write to us. Your email is used only to reply and never joins a list.' }
  },

  support: {
    other: "Looking for help with Minimalist? Its questions are on <a href=\"{minimalist}\">its own page</a>.",
    title: "Support · Stack'd Finance",
    description: 'Help for Stack\'d: getting started, backups, bank statement import, purchases, and how to reach the studio.',
    eyebrow: "Stack'd Finance · Support",
    h1: 'How can we help?',
    lede: 'The app carries its own User Manual and FAQ under the + button, then Others &amp; Settings. The most common questions are answered below. For anything else, write to {email} and a person will reply.',
    // Service status. Normally the "all running normally" text. During an
    // incident, replace `p` with a dated notice IN EVERY LANGUAGE, re-run
    // tools/site/pages.cjs and push — this is the only channel the app has,
    // because there are no accounts and no mailing list. See
    // docs/broker-runbook.md step 6.
    status: {
      h: 'Service status',
      p: 'All running normally. Stack\'d works offline, and depends on no server of ours, so it keeps working whatever happens here. If something is wrong, we post it on this line.'
    },
    tips: [
      { h: "Back up before you switch phones", p: "Stack'd Finance keeps no copy of your data anywhere but your device. Before uninstalling or moving to a new phone, open Others &amp; Settings → <b>Backup</b>, tap <b>Back up now</b> and restore that file on the new device. On iPhone, a backup on iCloud Drive is already there waiting." },
      { h: "Lost data cannot be recovered by us", p: "There is no account, and no copy of your data on any server, so we cannot restore anything. If you have a backup file or a CSV export, restore it in Others &amp; Settings → <b>Backup</b>: accounts and categories come back too." },
      { h: 'Reporting a bug', p: 'Email us the app version (shown in Others &amp; Settings), your phone model and what you expected to happen. Never send a real bank statement; describe the format instead.' }
    ],
    faqH: 'Frequently asked',
    faq: [
      { q: 'How do I set up an account?', a: 'Tap the + button in the bottom bar and choose <b>Add Account</b>, or use the Add Account tile at the end of the accounts row on Home. Give it a name, an icon and an opening balance. From then on the balance is always computed from your transactions, so it stays in sync automatically.' },
      { q: 'How do I add a new transaction?', a: 'Tap the + button and choose <b>Add Log</b>. Pick Expense, Income or Transfer, then enter the amount, date, account and category. You can also add a note and tags, or turn on the repeat option to make it recurring (daily, weekly, monthly…).' },
      { q: 'How do I edit or delete a transaction?', a: 'Open <b>History</b> (the list icon in the bottom bar) and tap any transaction to open it in the editor. Change what you need and save, or use Delete. If the transaction is part of a recurring series, you will be asked whether the change should apply to only this one, this and future ones, or the whole series.' },
      { q: "How do I import a bank statement?", a: "Go to Others &amp; Settings → <b>Import and export</b> and choose Import. Stack'd Finance reads bank statements in CSV, camt.053 (ISO 20022) or MT940, QIF files and exports from MoneyStats. Check opens a review of what will be added, what is already logged and which rows are transfers between your own accounts; nothing is saved until you tap Import." },
      { q: "How do I set up widgets on my Home screen?", a: "On Home, in the <b>Widgets</b> section, tap <b>Add</b> to pick one from the gallery, preview it with your own data and choose its size. Tap <b>Edit</b>, or long-press a widget, to rearrange them: drag it to a new place, change its size and options, or remove it." },
      { q: "How do I add Stack'd Finance widgets to my phone?", a: "Update Stack'd Finance and open it once, then add a widget the way your phone does. On iPhone, touch and hold an empty spot on the Home Screen, tap <b>Edit</b> → <b>Add Widget</b> (or <b>+</b>) and search for Finance (Stack'd before version 1.5); the Lock Screen has a + of its own. On Android, touch and hold the Home screen, tap <b>Widgets</b> and pick Finance. When balances are hidden in the app, the widgets hide their amounts." },
      { q: 'How do I set up a loan?', a: 'Tap the + button and choose <b>Debt</b>. Pick a loan type to open the simulator, enter the amount, interest rate and duration, and review the full payment schedule. You can keep it as a simulation or track it as an active loan. Tracking links it to a recurring expense so your progress updates automatically as payments are logged.' },
      { q: 'How do I manage categories?', a: "Go to <b>Others → Categories</b> to see all your categories, or tap a category to see its activity or edit its name, icon and color. Stack'd Finance ships with a default set, which is what the free plan uses. Creating categories of your own is part of Stack'd Pro; the + button, then <b>Add Category</b>, is where you do it once Pro is unlocked." },
      { q: "How do I use tags?", a: "Tags are free-form labels you type in the <b>Tags</b> field when creating or editing a transaction; the picker suggests the ones you already use. Under <b>Others → Tags</b> you can add a tag, rename one, merge two by renaming one onto the other, and link tags to categories. Filter History by tag to see everything with that label." },
      { q: 'Can I change the language or currency?', a: 'Yes, both are in Others &amp; Settings. The interface is available in English, French, Italian, Spanish and Portuguese and switches instantly. Each account can have its own currency; accounts in a currency other than your main one are shown separately rather than converted.' },
      { q: 'How do I delete all my data?', a: 'Others &amp; Settings has a Factory Reset in the Danger Zone that erases every account, budget and transaction permanently. Uninstalling the app does the same. That covers everything you record, because it is stored only on your device. For anything about those records the app cannot do itself, write to {email}.' }
    ],
    buyH: 'Purchases',
    buy: [
      { q: 'What is free, and what is paid?', a: "Stack'd Finance is free to use, with one optional purchase. The free plan gives you up to two wallets and the categories the app ships with; everything else, from repeating logs to the debt simulator, statement import, widgets and CSV export, is included. <b>Stack'd Pro</b> is a one-time purchase that lifts both of those limits. Its price is shown in the app before you buy, in your own currency." },
      { q: "What does Stack'd Pro unlock?", a: 'As many wallets as you need, and categories of your own. It is billed once by Google Play or the App Store through your store account; it is not a subscription and never renews. Nothing you have already recorded is ever hidden or deleted on the free plan, only creating more is limited, so unlocking Pro later changes nothing about your existing data.' },
      { q: "I bought Stack'd Pro. How do I get it on a new phone?", a: 'Open <b>Others &amp; Settings → In-app purchases</b> and tap <b>Restore purchase</b>. Any device signed in to the same Google or Apple account that bought it gets the unlock back, at no further cost. Your data does not travel with the purchase: move that with a CSV export and import, as described above.' },
      { q: 'Can I get a refund?', a: 'Refunds are handled by the store that took the payment, under its own rules: Google Play or the App Store. We cannot issue them ourselves, because the money never passes through us. If something is wrong with the app, write to us anyway and we will try to fix it.' }
    ],
    still: { h: 'Still stuck?', p: 'Write to us. Your email is used only to reply and never joins a list.' }
  },

  notFound: {
    title: "Page not found · Stack'd",
    h1: 'That page is not in the ledger.',
    lede: 'The address may be mistyped, or the page has moved.',
    back: 'Back to the studio'
  },

  // Furniture of the legal pages (tools/site/legal.cjs). The clauses
  // themselves come from the app's dictionaries, not from here.
  legal: {
    termsTitle: 'Terms of Use', privacyTitle: 'Privacy Policy',
    seeTerms: 'See also the Terms of Use', seePrivacy: 'See also the Privacy Policy',
    metaTerms: "The terms under which Stack'd Finance, the privacy-first personal finance tracker, is licensed to you.",
    metaPrivacy: "Stack'd Finance keeps your money on your phone. The only exception is Bank Connect, an optional feature you turn on yourself; this policy explains exactly what it sends and what is kept.",
    // The one website-specific privacy clause. The app is not a website, so it
    // has no dictionary key; the hand-written English privacy.html must carry
    // exactly this text (legal.cjs checks).
    website: {
      h: 'This website',
      d: 'This website is a set of static pages. It sets no cookies, runs no analytics and embeds no third-party scripts. When you arrive from another site, it reads the language your browser asks for, to open the page in that language; nothing about it is stored. Our hosting provider may keep standard, short-lived server logs (such as IP address and requested page) for security and capacity purposes, as any web host does.'
    }
  }
};
