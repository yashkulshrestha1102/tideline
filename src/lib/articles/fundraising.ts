import type { Article } from './types';

export const investorList: Article = {
  slug: 'seed-round-investor-list',
  cat: 'Fundraising',
  title: 'How to build a seed-round investor list that actually converts',
  description:
    'A practical method for turning a long list of names into a short, ranked list of investors who are likely to say yes to your seed round.',
  mins: 8,
  published: '2026-12-21',
  featured: true,
  body: [
    { type: 'p', text: 'Most founders start their raise with a spreadsheet of every investor they have heard of. It feels productive, and it is the main reason seed rounds drag on for months. A long list spreads your time thin, burns warm connections on poor fits and teaches you very little about what the market thinks of your company. A good list is short, ranked and built on evidence.' },
    { type: 'h2', text: '1. Start from fit, not fame' },
    { type: 'p', text: 'The best-known funds are rarely the best first conversations. An investor is a real prospect only when four things line up at the same time:' },
    { type: 'ul', items: [
      'Stage: they write cheques at your stage today, not at the stage they backed five years ago.',
      'Sector: their thesis covers your market, and they have recently invested in something adjacent but not competing.',
      'Cheque size: what they typically put in fits the round you are raising, either as a lead or as a follower.',
      'Geography: they invest in companies registered and operating where you are.',
    ] },
    { type: 'p', text: 'If any one of these is missing, the conversation is usually polite and short. Write the four criteria at the top of your sheet and remove every name that fails one of them, however famous.' },
    { type: 'h2', text: '2. Look for evidence of recent activity' },
    { type: 'p', text: 'Funds have cycles. A fund that is near the end of its investment period may still take meetings but rarely makes new bets. Check for evidence of the last twelve months: new portfolio announcements, partners posting about deals, a recently announced fund. Investors who are actively deploying are the ones who move quickly.' },
    { type: 'h2', text: '3. Separate leads from followers' },
    { type: 'p', text: 'Your round needs someone to set the terms and commit first. Many angels and smaller funds prefer to follow once a lead is in place. Mark each name as a likely lead or a likely follower. Spend your first weeks on leads; followers become much easier once you can tell them who is leading and on what terms.' },
    { type: 'h2', text: '4. Rank, then work in waves' },
    { type: 'p', text: 'Give each investor a simple score out of ten based on fit and on how warm your path to them is. Then split the list into waves of about ten to fifteen names.' },
    { type: 'ol', items: [
      'Wave one: strong fits with a warm path. These conversations teach you what objections to expect.',
      'Wave two: strong fits you can reach through a credible introduction, once your pitch is sharper.',
      'Wave three: weaker fits and cold outreach, only if the first two waves do not close the round.',
    ] },
    { type: 'p', text: 'Running investors in waves keeps conversations at a similar stage, which creates natural momentum: when several investors are in second meetings in the same fortnight, decisions come faster.' },
    { type: 'h2', text: '5. Track every conversation like a pipeline' },
    { type: 'p', text: 'For each investor, record the date of first contact, the stage of the conversation, the next step and who owes it. Write down every question you were asked. After ten meetings you will see the same three or four concerns repeating, and you can address them in your deck before the next wave.' },
    { type: 'tip', title: 'How Raisedesk helps', text: 'Raisedesk ranks investors on stage, sector, cheque size, geography and impact focus, and shows the reasons behind each score, so the shortlist above is your starting point rather than weeks of research. During early access our team prepares it with you.' },
    { type: 'h2', text: 'A short checklist' },
    { type: 'ul', items: [
      'Every name passes all four fit criteria.',
      'Each investor has shown recent activity.',
      'Leads and followers are marked.',
      'The list is ranked and split into waves.',
      'Every conversation has a next step and an owner.',
    ] },
  ],
};

export const warmIntros: Article = {
  slug: 'warm-intros-vs-cold-outreach',
  cat: 'Fundraising',
  title: 'Warm intros vs cold outreach: making every contact count',
  description:
    'When a warm introduction is worth waiting for, when a well-written cold email works, and how to write both so they get a reply.',
  mins: 4,
  published: '2026-12-21',
  body: [
    { type: 'p', text: 'Founders are often told that warm introductions are the only way to reach investors. They do get more replies, because someone the investor trusts has already done a first filter. But a weak introduction can hurt you, and a sharp cold email can open doors a lukewarm intro never would. What matters is the quality of the signal, not the channel.' },
    { type: 'h2', text: 'What makes an introduction genuinely warm' },
    { type: 'ul', items: [
      'The person introducing you knows your work and can say one specific, credible thing about it.',
      'The investor values that person’s judgement: a founder they backed, a co-investor or an operator they respect.',
      'The investor agreed to the introduction before it was made (a “double opt-in”).',
    ] },
    { type: 'p', text: 'An introduction from someone who barely knows you, sent without asking the investor first, is closer to a cold email with an extra step, and it spends your connector’s goodwill.' },
    { type: 'h2', text: 'Make introductions easy to forward' },
    { type: 'p', text: 'Do not ask a connector to write about you from scratch. Send them a short, separate email they can forward as it is: three or four lines on what you do, the traction that matters, what you are raising, and why this particular investor is a fit. Attach nothing large; a link to a short deck is enough.' },
    { type: 'h2', text: 'When cold outreach works' },
    { type: 'p', text: 'Cold emails get replies when they are obviously written for one investor. That means referring to their thesis or a specific investment, stating your traction in one line, and asking for something small and clear, such as a 20-minute call. Keep it under 150 words. Generic emails sent to hundreds of investors are easy to spot and easy to ignore.' },
    { type: 'tip', title: 'A simple structure for a cold email', text: 'One line on why them. One line on what you do. One line of traction. One line on the round. One clear ask. Your name and a link.' },
    { type: 'h2', text: 'Follow up, once' },
    { type: 'p', text: 'Investors are busy, and a single polite follow-up after a week is normal. Use it to add something new, such as a customer win or a metric update, rather than just asking again. If there is still no reply, move on and keep them on your list for your next update.' },
    { type: 'tip', title: 'How Raisedesk helps', text: 'Every Raisedesk introduction is double opt-in: an investor sees your summary first and agrees before we connect you, so each conversation starts with mutual interest.' },
  ],
};
