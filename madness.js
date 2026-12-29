// Midnight Madness 2027: shared by the homepage banner and madness.html.
//
// Any element with data-madness-phase="early regular" shows only during the
// phases it lists. That is how the early bird price, the Register buttons
// and the homepage banner switch themselves off without a deploy.
//
// Kept separate from config.js because that file mirrors the Configuration
// sheet. Times are Mountain Standard Time (UTC-7).
//
// To preview another date, add ?now=2027-02-04T12:00:00-07:00 to the URL.
(function () {
    const EARLY_BIRD_ENDS = new Date('2027-01-02T00:00:00-07:00');    // through Jan 1
    const REGISTRATION_ENDS = new Date('2027-02-03T17:00:00-07:00');  // Feb 3, 5pm
    const EVENT_ENDS = new Date('2027-02-07T00:00:00-07:00');         // Sat Feb 6, midnight

    const override = new Date(new URLSearchParams(location.search).get('now') || NaN);
    const now = isNaN(override) ? new Date() : override;

    const phase = now < EARLY_BIRD_ENDS ? 'early'
        : now < REGISTRATION_ENDS ? 'regular'
        : now < EVENT_ENDS ? 'closed'
        : 'over';

    document.querySelectorAll('[data-madness-phase]').forEach(el => {
        el.hidden = !el.dataset.madnessPhase.split(' ').includes(phase);
    });
})();
