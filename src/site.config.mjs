// EVERYTHING YOU NEED TO CHANGE IS IN THIS FILE.
// It describes a made-up plumbing business. Replace all of it before you go live.

export const site = {
  // While true, the page shows a demo notice and asks Google to stay away.
  // Set it to false when the details are real.
  demo: true,

  name: 'Example & Co Plumbing',
  // Short version, painted on the ute. About 16 characters fits best.
  signName: 'Example & Co',
  url: 'https://www.example.com',

  // Leave either one empty ('') to hide it. Keep at least one.
  phone: '(02) 5550 0142',
  email: 'hello@example.com',

  // Leave any of these empty to hide them.
  hours: 'Monday to Friday, 7am to 4pm',
  licence: '',        // e.g. 'NSW contractor licence 000000C'
  businessNumber: '', // e.g. 'ABN 00 000 000 000'

  region: 'Exampleton',
  areas: ['Exampleton', 'Sampleford', 'Demo Heights', 'Placeholder Bay'],

  lang: 'en-AU',
  country: 'AU',
  // The nearest match from https://schema.org/HomeAndConstructionBusiness, such as
  // 'Electrician', 'RoofingContractor' or 'HousePainter'.
  schemaType: 'Plumber',

  colours: { paint: '#0F4C5C', paintDark: '#093642', stripe: '#F2A541', ink: '#10252B', paper: '#F3F6F5' },
  // What the ute carries: 'pipes', 'ladder' or 'none'.
  load: 'pipes',

  headline: 'Leaks, drains and hot water, sorted properly.',
  intro: 'Tell us what is going on and where you are. We will ask the right questions and give you a clear price before we start.',

  services: [
    ['Blocked drains', 'Slow sinks, overflowing gullies and toilets that will not clear.'],
    ['Hot water', 'No hot water, leaking tanks and replacing old units.'],
    ['Leaking taps and toilets', 'Drips, running cisterns and worn-out fittings.'],
    ['Bathrooms and kitchens', 'Moving pipes and fitting off for your renovation.'],
  ],

  steps: [
    ['You tell us about the job', 'Call or email. A few words are enough to start.'],
    ['We ask a few questions', 'We work out what to bring and give you a time.'],
    ['You get a clear price', 'We look at the job and price it before any work starts.'],
    ['We do the work and tidy up', 'We show you what we did before we leave.'],
  ],

  faqs: [
    ['What should I do while I wait?', 'If water is running where it should not be, turn it off at the meter. Many meters are near the front boundary.'],
    ['Do I need to be home?', 'Someone needs to let us in and show us the problem. If that is hard, tell us and we will work something out.'],
    ['Can you price it over the phone?', 'For simple jobs we can often give you a range. For anything hidden in a wall or underground, we need to look first.'],
  ],
};
