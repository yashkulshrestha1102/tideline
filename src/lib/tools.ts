/** Free founder & investor tools. Each one has its own page at /tools/<slug>. */
export type ToolInfo = {
  slug: string;
  icon: string;
  title: string;
  short: string; // card text
  description: string; // meta description
  audience: 'Founders' | 'Investors' | 'Both';
  how: string[]; // "How to use" steps shown under the tool
};

export const tools: ToolInfo[] = [
  {
    slug: 'runway-calculator',
    icon: 'drop',
    title: 'Burn-rate & runway calculator',
    short: 'See your runway, the month cash runs out, and when to start raising.',
    description: 'Free startup runway calculator: enter cash, monthly costs and revenue to see burn rate, runway, cash-zero month and when to start fundraising.',
    audience: 'Founders',
    how: [
      'Enter the cash in your bank today and your average monthly costs and revenue.',
      'Add expected monthly growth for revenue and costs (0% if unsure).',
      'Read your net burn, runway and the month cash runs out. The chart shows the month-by-month balance.',
      'Use the “start raising by” date as your latest safe date to begin preparing a round.',
    ],
  },
  {
    slug: 'unit-economics',
    icon: 'chart',
    title: 'Unit economics calculator',
    short: 'CAC, LTV, LTV:CAC and payback period in one clean view.',
    description: 'Free unit economics calculator for startups: customer acquisition cost (CAC), lifetime value (LTV), LTV to CAC ratio and CAC payback in months.',
    audience: 'Founders',
    how: [
      'Enter what you spent on sales and marketing in a period and the new customers it brought.',
      'Add average monthly revenue per customer, gross margin and monthly churn.',
      'Read CAC, LTV, the LTV:CAC ratio and how many months it takes to earn back CAC.',
    ],
  },
  {
    slug: 'dilution-calculator',
    icon: 'layers',
    title: 'Dilution & cap table calculator',
    short: 'Model a round: post-money, investor stake, option pool and founder ownership.',
    description: 'Free dilution calculator for Indian startups: model pre-money valuation, investment, ESOP pool and see post-money cap table and founder ownership.',
    audience: 'Founders',
    how: [
      'Enter each founder’s current ownership and any existing ESOP pool.',
      'Enter the pre-money valuation and the amount you are raising.',
      'Set the ESOP pool the investor wants after the round and whether it is created before the money (pre-money).',
      'Read the post-money cap table and each founder’s ownership after the round.',
    ],
  },
  {
    slug: 'investor-fit',
    icon: 'target',
    title: 'Investor fit score',
    short: 'Score any investor against your startup on the five factors we use.',
    description: 'Check how well an investor fits your startup on stage, sector, cheque size, geography and ESG focus, with a transparent 0–100 score.',
    audience: 'Both',
    how: [
      'Describe your startup: stage, sectors, round size, country and impact focus.',
      'Describe the investor from their website or recent deals.',
      'Read the overall fit score and the breakdown across the five factors, with what to check next.',
    ],
  },
  {
    slug: 'pitch-deck-checklist',
    icon: 'video',
    title: 'Pitch deck checklist',
    short: 'Twelve slides investors expect, with what each must prove. Saves as you go.',
    description: 'Free interactive pitch deck checklist: the 12 slides seed investors expect and what each slide must prove, with progress saved in your browser.',
    audience: 'Founders',
    how: [
      'Open each slide to see what it must prove and a common mistake to avoid.',
      'Tick a slide when your deck covers it. Progress is saved in this browser only.',
      'Print or save as PDF to share with your co-founders.',
    ],
  },
  {
    slug: 'data-room-checklist',
    icon: 'lock',
    title: 'Data room checklist (India)',
    short: 'Every document investors ask for in due diligence, folder by folder.',
    description: 'Free due diligence data room checklist for Indian startups: corporate, cap table, financial, tax, legal, IP, HR and data protection documents.',
    audience: 'Both',
    how: [
      'Work through each folder and tick documents you have ready.',
      'Progress is saved in this browser only, nothing is uploaded.',
      'Investors can use the same list to track what they still need from a company.',
    ],
  },
  {
    slug: 'esg-tracker',
    icon: 'leaf',
    title: 'ESG readiness tracker',
    short: 'A simple environmental, social and governance score for early-stage teams.',
    description: 'Free ESG readiness tracker for early-stage startups: answer simple environmental, social and governance questions and get a score with next steps.',
    audience: 'Founders',
    how: [
      'Tick each practice your company already follows.',
      'See your score for Environment, Social and Governance, and the total.',
      'Use the unticked items as your next steps. Progress is saved in this browser only.',
    ],
  },
  {
    slug: 'investor-update-generator',
    icon: 'doc',
    title: 'Investor update generator',
    short: 'Turn your monthly numbers and news into a clear update email.',
    description: 'Free investor update generator: fill in metrics, highlights, challenges and asks to create a ready-to-send monthly investor update email.',
    audience: 'Founders',
    how: [
      'Fill in your company name, the month and your key metrics.',
      'Add highlights, challenges and specific asks (one per line).',
      'Copy the generated email and send it from your own inbox.',
    ],
  },
];

export const getTool = (slug: string) => tools.find((t) => t.slug === slug);
