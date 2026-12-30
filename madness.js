// Midnight Madness 2027: shared by the homepage banner and madness.html.
//
// The HTML holds only the current (early bird) wording. Later wording lives
// in SLOTS below and is written in when its phase starts, because search
// engines index hidden text: "Registration is closed" must not be in the page
// while registration is open.
//
// data-madness-phase="early regular" -- removed from the page outside the
//   listed phases.
// data-madness-slot="name" -- content replaced from SLOTS, if the current
//   phase has an entry for that name.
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

    const SLOTS = {
        regular: {
            cta: 'Register your team',
            offer: 'Registration closes February 3 at 5 PM.'
        },
        closed: {
            cta: 'Tournament info',
            status: '<p><strong>Registration is closed.</strong> See you at the Cave!</p>'
        },
        over: {
            status: '<p><strong>The 2027 tournament is over.</strong> Thank you to every team that played!</p>'
        }
    };

    document.querySelectorAll('[data-madness-phase]').forEach(el => {
        if (!el.dataset.madnessPhase.split(' ').includes(phase)) el.remove();
    });

    const slots = SLOTS[phase] || {};
    document.querySelectorAll('[data-madness-slot]').forEach(el => {
        const content = slots[el.dataset.madnessSlot];
        if (content) el.innerHTML = content;
    });
})();
