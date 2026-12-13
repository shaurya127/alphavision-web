export type Faq = { q: string; a: string };

export const buyerFaqs: Faq[] = [
  {
    q: "What is ZipGrab?",
    a: "ZipGrab is a live video shopping platform for India. A host runs a show, lots come up one at a time, and you bid or buy while you watch. After the show, every order's packing is recorded and sent to you before it ships.",
  },
  {
    q: "Do I need the app to watch a show?",
    a: "No. Shows run in the browser as well as in the app. The app is the better way to get reminders before a show starts and alerts when you are outbid.",
  },
  {
    q: "How does bidding work?",
    a: "Each lot has a timer. A bid placed in the last 15 seconds adds 30 seconds, so a lot only closes when nobody wants to bid any more. Nobody wins by sniping.",
  },
  {
    q: "What is the packing video?",
    a: "Orders are not packed during the show. After it, every order is recorded being packed, from the lot on the table to the sealed box with the label on it. The video is sent to your order updates, so you and the seller both have the same record.",
  },
  {
    q: "What if something is wrong with what I receive?",
    a: "You have 48 hours after delivery to raise it from the order. It is judged against the packing video, not an argument. The full policy is on the returns page.",
  },
  {
    q: "How do I delete my account?",
    a: "From the app, under Help and grievance officer, or from the delete-account page on this site, which works even if you no longer have the app installed.",
  },
];

export const supportFaqs: Faq[] = [
  {
    q: "I won a lot but have not paid yet. What happens?",
    a: "An auction win has a payment window shown on the order. If it is not paid in that window the lot is released back to the seller and repeated non-payment can suspend bidding on the account.",
  },
  {
    q: "Where is my order?",
    a: "Every order has a tracking link once it ships. Shipping is insured, and the packing video on the order shows exactly what went into the box.",
  },
  {
    q: "I want to return something.",
    a: "Raise it from the order within 48 hours of delivery. Open the order, choose Raise a dispute, and describe what is wrong. It is checked against the packing video.",
  },
  {
    q: "I want to delete my account and data.",
    a: "Use the delete-account page on this site or the Delete my account option in the app. You do not need the app installed to make the request.",
  },
  {
    q: "I am a seller or host and have a question.",
    a: "Write to the support address below with your business name and we will route it. Payout and consignment questions go to the same place.",
  },
];
