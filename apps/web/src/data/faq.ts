export type Faq = { q: string; a: string };
export type FaqGroup = { title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    title: 'The basics',
    items: [
      {
        q: 'What is PlantCircle?',
        a: 'A weekly cook club for plant-based food. You join a Circle of people near you, cook one theme a week at home, share what you made, and meet up for cooking nights and potlucks when you feel like it.',
      },
      {
        q: 'Who can join?',
        a: 'Anyone who is 18 or older. Members meet in person, so PlantCircle is for adults.',
      },
      {
        q: 'Do I have to be vegan?',
        a: 'No. Every diet is welcome. The food shared in Circles is mostly plant-based, and telling us your diet is optional. If you do, it stays private.',
      },
      {
        q: 'What does it cost?',
        a: 'Nothing. Joining PlantCircle and its Circles is free, and there are no payments in the app.',
      },
      {
        q: 'Where does it work?',
        a: 'Anywhere. Circles are local or online, and anyone can start one. If there isn’t a Circle near you yet, start your own and invite friends with a link.',
      },
    ],
  },
  {
    title: 'Circles and the weekly theme',
    items: [
      {
        q: 'How does the weekly theme work?',
        a: 'Each Circle sets a theme for the week, like “Leftovers made new” or “One pot”. Cook it at home on any day, share a photo and a line, and your post counts for that week until Sunday.',
      },
      {
        q: 'Who can see what I post?',
        a: 'Only the members of the Circle you post in. Posts are never public and never shown to people outside that Circle.',
      },
      {
        q: 'What can I post besides food I cooked?',
        a: 'Tips, questions and finds nearby, like a good market stall or a shop with fresh tofu. Members can comment, say yum, or ask the cook how they made it.',
      },
      {
        q: 'Who keeps a Circle friendly?',
        a: 'Each Circle has hosts who can remove posts and comments that break the rules. Anyone can report a post, comment or person, and a real person on our team reviews every report.',
      },
    ],
  },
  {
    title: 'Cooking nights and potlucks',
    items: [
      {
        q: 'How do I join a cooking night?',
        a: 'Open the Plan and tap Join. You’ll see who’s going, and the exact address arrives before the day. If it’s full, join the waitlist and you’ll be offered the spot when one opens.',
      },
      {
        q: 'Why is the address hidden at first?',
        a: 'Most cooking nights happen in someone’s home. The host’s address goes only to confirmed guests, at a time the host chooses, so it never sits on a public page.',
      },
      {
        q: 'Can I host my own?',
        a: 'Yes. Share three things you cooked with your Circle and you can host online cook-alongs. In-person Plans open two weeks after you join.',
      },
      {
        q: 'Can friends come without the app?',
        a: 'They can look at the invite or the Plan in their browser first. To join, they create a free account.',
      },
    ],
  },
  {
    title: 'Privacy and your account',
    items: [
      {
        q: 'Do you track my location?',
        a: 'No. You choose your city or area yourself. We never collect your exact location.',
      },
      {
        q: 'Do you use analytics?',
        a: 'Only if you say yes. You can change your mind at any time in the app, and your diet is never sent to analytics.',
      },
      {
        q: 'How do I delete my account?',
        a: 'In the app, go to Profile, then Account, then Delete account. Your posts, comments and profile are removed.',
      },
    ],
  },
];
