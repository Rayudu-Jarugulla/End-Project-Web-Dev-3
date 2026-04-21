# Loan Clarity

A React app that shows STEM students the real cost of an education loan before they sign. Save multiple offers, compare them side by side, and see how stressful the EMI will feel against a first-job salary.

## The problem

Education loans get pitched with a single number: the interest rate. The bill that lands a year later is built from many more numbers that nobody spells out up front. Moratorium interest capitalises onto the principal during the study years. Processing fees come off the disbursal. GST gets added on top of those fees. Forex markup eats another slice if the program is abroad. By the time repayment begins, the original sticker price barely resembles what is owed.

Loan Clarity puts the full number in one place, lets the user save real bank offers, and shows which one is actually cheaper.

## Features

- **Authentication** with Google Sign-In via Firebase. Each account has its own private data.
- **Loan calculator** with inputs for tuition, extras, margin money, interest rate, tenure, moratorium and fees. Three modes for moratorium interest (capitalised, paid monthly, waived).
- **True cost breakdown** with a stacked composition bar showing principal, fees, moratorium interest and repayment interest.
- **Hidden costs checklist** that tallies six fees commonly buried in the sanction letter.
- **Saved scenarios** stored in Firestore. Save the current form with a name, update with fresh numbers, or delete.
- **Side by side compare** that pulls any two saved scenarios into a verdict card with EMI, total bill, and interest deltas.
- **Repayment stress score** against expected monthly salary, with five verdict bands.
- **First year amortisation table** showing the principal and interest split for every EMI in the opening year.

## Tech stack

- React 19 with JavaScript (no TypeScript)
- Vite as the dev server and bundler
- React Router for routing between the login page and the dashboard
- Firebase Authentication with Google Sign-In
- Cloud Firestore for per-user scenario storage
- Plain CSS with custom properties for tokens. No UI framework.

## Folder layout

```
src/
  App.jsx                routes
  main.jsx               Vite entry, wraps with providers
  index.css              tokens, base resets
  App.css                shell layout
  components/            reusable UI building blocks
  pages/
    Login.jsx
    Dashboard.jsx
    AuthPage.css
  context/
    AuthContext.jsx
    ScenariosContext.jsx
  services/
    firebase.js          auth and firestore init
  state/
    defaults.js
    calc.js              pure EMI and amortisation math
    hiddenCosts.js
```

## Running it locally

Node 18 or newer.

1. Install packages:

   ```
   npm install
   ```

2. Create a Firebase project at https://console.firebase.google.com and enable:
   - **Authentication** with the **Google** provider
   - **Cloud Firestore** in production mode

3. From the project settings, copy the web app config and create a `.env` file at the root:

   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

4. Add a Firestore security rule so each user can only read and write their own scenarios:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{db}/documents {
       match /users/{uid}/scenarios/{scenarioId} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```

5. Start the dev server:

   ```
   npm run dev
   ```

The app comes up on `http://localhost:5173`. Click **Continue with Google**, pick an account, and you land on the dashboard.

To build a production bundle:

```
npm run build
```

Output lands in `dist/`.

## React concepts used

- Functional components, props, composition
- `useState` throughout the form and UI state
- `useEffect` for the auth listener and the Firestore subscription
- `useMemo` for the loan calculation and amortisation schedule
- `useCallback` for context handlers and compare actions
- `useRef` to autofocus the sign-in button on the login page
- `React.lazy` plus `Suspense` for code splitting the dashboard
- `Context` for auth and scenarios state
- React Router with a protected route that redirects unauthenticated users
- Lifting state up (form state lives in Dashboard, scenarios live in context)
- Controlled components for every input
- Conditional rendering for verdict bands, empty states, loading skeletons
- Lists and keys through every mapped section

## A note on the numbers

The calculations follow common Indian education loan structures for 2026. The tool is meant as a thinking aid, not a quote. The real numbers on a loan agreement are what matter, and they will deviate from what this page shows.

## Credits

Built as an end term project for a university React course. Problem statement sourced from the Razorpay "Fix My Itch" list.
# End-Project-Web-Dev-3
# End-Project-Web-Dev-3
