# Optional fields:
#   more_links  extra links shown after the main one, e.g. [{'label': 'Deck', 'href': '/x.pdf'}]
#   doc_link    the PRD, teardown or case study file (PDFs live in public/), with doc_label
#   case_page   False when the doc itself is the write-up, so there's no /work/<slug> page
# Experience, newest first. Only facts the owner has confirmed; leave a date out rather than guess it.
EXPERIENCE = [
    {'when': 'Now', 'role': 'Associate Product Manager', 'org': 'CWI Studio', 'note': 'Startup, remote.'},
    {'when': '2026', 'role': 'Freelance product builder', 'org': 'Two Gujarat businesses',
     'note': 'Fleet Desk for an 11-truck cement fleet and Order Desk for a plastics manufacturer.'},
    {'when': '2026', 'role': 'PM Fellow, Top Fellow', 'org': 'NextLeap', 'note': 'Scored 223.13 of 300 against a 208.57 cutoff.'},
    {'when': 'Jan–May 2024', 'role': 'Full stack developer intern', 'org': 'Larsen & Toubro (L&T)',
     'note': 'Shipped an internal issue tracker used daily by 50+ people across 5 projects.'},
    {'when': '2025', 'role': 'B.Tech, Computer Science', 'org': 'Parul University',
     'note': 'Also Placement Coordinator: placements for 200+ students and 20+ companies.'},
]

# Work tracks, in homepage order. The colour marks the track everywhere on the site.
TRACKS = [
    {'key': 'b2b', 'name': 'B2B & operations', 'color': 'orange',
     'desc': 'Work for a truck fleet, a factory and an internal team at L&T.'},
    {'key': 'ai', 'name': 'AI products', 'color': 'blue',
     'desc': 'Products built on LLMs, each with a live demo.'},
    {'key': 'strategy', 'name': 'Product strategy', 'color': 'magenta',
     'desc': 'PRDs, teardowns and concepts across fintech and consumer apps.'},
]
TRACK_BY_KEY = {t['key']: t for t in TRACKS}

CASE_FILES = [
    {
        'title': 'Fleet Desk',
        'slug': 'fleet-desk',
        'flagship': True,
        'tag': 'B2B',
        'track': 'b2b',
        'deck': 'An AI operations desk for an 11-truck cement fleet: drivers keep reporting trips in Hinglish on WhatsApp, and the owner gets per-truck P&L, payroll and a list of what needs attention.',
        'role': 'Freelance: research, product and build',
        'stack': 'LLM parsing, React, Firebase. Built with Claude as coding partner.',
        'year': '2026',
        'status': 'In use, not yet at scale',
        'cover_metric': '29',
        'cover_label': 'Odometer anomalies flagged in the first month',
        'figure_label': 'B2B · SMB operations',
        'narrative': [
            'An 11-truck cement fleet ran on drivers’ Hinglish WhatsApp messages and an Excel sheet. When I traced 237 trips end to end, the owner’s monthly summary left out maintenance and driver salaries, so a month that looked profitable was actually a loss.',
            'Instead of asking drivers to fill in forms, I started from how the work already happened: the WhatsApp messages. An LLM turns each message into a trip, then rules I defined calculate per-truck P&L and payroll from a single source of truth.',
            'I then turned the agent into Fleet Desk, a multi-fleet web app. Each fleet’s data is private, with owner, editor and viewer access, and the home screen shows the month’s net profit and a “needs attention” list: trucks still out, likely entry mistakes and unpaid repairs.',
        ],
        'pullQuote': 'Costs were dropped when trip data moved from WhatsApp to the monthly summary.',
    },
    {
        'title': 'Order Desk',
        'slug': 'order-desk',
        'tag': 'B2B',
        'track': 'b2b',
        'deck': 'An order-to-cash prototype for a plastics manufacturer: dealer orders on WhatsApp become an order book, the truck is checked item by item before billing, and overdue credit gets a drafted reminder.',
        'role': 'Freelance: research, product and build',
        'stack': 'LLM parsing, workflow automation. Built with Claude as coding partner.',
        'year': '2026',
        'status': 'Prototype, 1-month pilot scoped',
        'cover_metric': 'Load → bill',
        'cover_label': 'A bill can only be raised once the truck is loaded',
        'figure_label': 'B2B · order-to-cash',
        'narrative': [
            'A plastic thermoware manufacturer took dealer orders on WhatsApp, often in Hinglish. I mapped the full order-to-payment flow, from order intake to loading, billing and credit collection, to find where delays and mistakes crept in.',
            'The prototype reads each WhatsApp order into a product-matched order book, checks the order item by item while the truck is loaded, and only allows the bill once loading matches. It also tracks credit dues and drafts payment reminders.',
            'I scoped a one-month pilot with three success measures, time per entry, errors caught and willingness to pay, and wrote a 12-page user guide for the team.',
        ],
        'pullQuote': 'The bill is raised only after the truck is loaded and checked.',
    },
    {
        'title': 'L&T Issue Tracker',
        'slug': 'lt-issue-tracker',
        'tag': 'B2B',
        'track': 'b2b',
        'deck': 'A 0-to-1 internal issue tracker for engineering and operations teams at Larsen & Toubro, adopted for daily use by 50+ people across 5 projects.',
        'role': 'Full stack developer intern, 4-person Agile team',
        'year': '2024',
        'status': 'Shipped, internal tool',
        'cover_metric': '~40 → <10',
        'cover_label': 'Follow-up emails a week',
        'figure_label': 'Enterprise · internal tool',
        'narrative': [
            'Engineering and operations teams across 5 projects were tracking issues by chasing each other over email.',
            'With stakeholders, I prioritized 8 core features, starting with the ones that unblocked cross-team coordination. Before development, I mapped access needs for every role, so permissions matched real responsibilities.',
            'Automated reminders, on creation, before the deadline and daily in the final 3 days, plus live status updates cut follow-up emails from about 40 a week to under 10.',
        ],
        'pullQuote': 'Automatic reminders and live status replaced most of the follow-up email.',
    },
    {
        'title': 'Blinkit Discovery Engine & Pehli Baar',
        'slug': 'blinkit-discovery-engine-pehli-baar',
        'track': 'ai',
        'tag': 'Built',
        'deck': 'An AI research engine that found Blinkit shoppers re-order rather than browse, and Pehli Baar, a concept MVP that protects a shopper’s first order in a new category.',
        'role': 'NextLeap Fellowship',
        'stack': 'Python, Groq, Next.js, TypeScript',
        'year': '2026',
        'link': 'https://pehli-baar.vercel.app/',
        'liveUrl': 'https://pehli-baar.vercel.app/',
        'liveDomain': 'pehli-baar.vercel.app',
        'more_links': [
            {'label': 'Research engine', 'href': 'https://web-three-ashy-40.vercel.app/'},
        ],
        'link_note': 'An independent concept, not affiliated with or endorsed by Blinkit.',
        'preview_image': '/previews/pehli-baar.png',
        'narrative': [
            'Part 1 of my NextLeap fellowship project: an AI research engine that collected 4,876 Blinkit reviews and posts from Google Play, Reddit and the App Store, kept the 1,582 that carried shopping-behavior signal, and sorted them into 11 themes.',
            'The finding: shoppers don’t browse Blinkit, they re-order. Convenience and habit reordering drew 649 labels and product quality distrust 397; discovery and recommendations drew just 40.',
            'Because shoppers rarely browse, Pehli Baar lowers the risk of trying a new category instead: if a shopper’s first order in a new category isn’t right, they get a refund with one tap.',
        ],
        'pullQuote': 'Reviews mentioned reordering 649 times and discovery 40 times.',
    },
    {
        'title': 'Spotify Review Analysis & Taste Bridge',
        'slug': 'spotify-review-analysis-taste-bridge',
        'track': 'ai',
        'tag': 'Built',
        'deck': 'An AI review engine that finds why listeners get stuck replaying the same music, and Unstick, an MVP that builds a path from songs they know to new ones.',
        'role': 'Product Builder',
        'stack': 'React, Vite, Groq, Spotify API',
        'year': '2025',
        'link': 'https://taste-unstick.vercel.app/',
        'liveUrl': 'https://taste-unstick.vercel.app/',
        'liveDomain': 'taste-unstick.vercel.app',
        'more_links': [
            {'label': 'Deck', 'href': '/spotify-taste-bridge-deck.pdf'},
        ],
        'doc_link': '/spotify-taste-bridge-deck.pdf',
        'preview_image': '/previews/spotify-taste-bridge.png',
        'narrative': [
            'Reviews didn\'t ask for more recommendations. They described replaying the same songs. I scraped App Store, Play Store and Reddit reviews to find out why before designing anything.',
            'Habit kept people in a rut more than taste did, so Unstick builds on music they already like instead of replacing it.',
            'In Unstick you pick an activity, set a novelty dial and get a five-track path from familiar to new. It takes under thirty seconds and leaves your library alone.',
            'I shipped the review engine and the Unstick MVP on Vercel with real review data, plus a graduation deck that covers the project from research to MVP.',
        ],
        'pullQuote': 'Listeners were stuck on habit more than taste, so Unstick starts from music they already like.',
    },
    {
        'title': 'Groww Weekly Review Pulse',
        'slug': 'groww-weekly-review-pulse',
        'track': 'ai',
        'tag': 'Built',
        'deck': 'An AI dashboard that turns 1,499 Groww app reviews into a weekly brief a PM can read in under 30 seconds. It sorts reviews into themes with 84% accuracy.',
        'role': 'Solo Builder',
        'stack': 'React, Groq, Gemini, Vercel',
        'year': '2026',
        'link': 'https://groww-weekly-pulse.vercel.app/',
        'liveUrl': 'https://groww-weekly-pulse.vercel.app/',
        'liveDomain': 'groww-weekly-pulse.vercel.app',
        'preview_image': '/previews/groww-weekly-pulse.png',
        'narrative': [
            'Product teams get more reviews than they can read. I scraped 1,499 Groww reviews and built a pipeline that handles Hindi text, emoji-only posts and one-word ratings.',
            'Every Monday the dashboard refreshes itself with five themes, top actions, user quotes and a ready-to-send team email. After the first build it needs no manual steps.',
        ],
        'pullQuote': 'Hindi text, emoji-only posts and one-word reviews broke keyword matching, so most of the work went into the data pipeline.',
    },
    {
        'title': 'HDFC MF FAQ Chatbot',
        'slug': 'hdfc-mf-faq-chatbot',
        'track': 'ai',
        'tag': 'Built',
        'deck': 'A RAG chatbot that answers questions about HDFC mutual fund documents in plain English. In testing it answered 26 of 30 real investor questions correctly.',
        'role': 'Product Builder',
        'stack': 'Python, RAG, Streamlit, LLM',
        'year': '2026',
        'link': 'https://hdfc-mf-faq.streamlit.app/',
        'liveUrl': 'https://hdfc-mf-faq.streamlit.app/',
        'liveDomain': 'hdfc-mf-faq.streamlit.app',
        'link_note': "Hosted on Streamlit's free tier, so it may take a moment to wake up.",
        'preview_image': '/previews/hdfc-mf-faq.png',
        'narrative': [
            'HDFC MF documents are long and hard to search, so investors end up reading whole PDFs to answer one question.',
            'I chunked and embedded FAQ documents, built a retrieval pipeline, and wrapped it in Streamlit so users can query in plain English. Next: show the source for each answer, so users can check it.',
        ],
        'pullQuote': 'Investors had to read whole PDFs to answer one question.',
    },
    {
        'title': 'Mastercard Checkout Teardown',
        'slug': 'mastercard-checkout-teardown',
        'track': 'strategy',
        'tag': 'Teardown',
        'deck': 'Why paying online with a card in India feels slower than UPI (card details, tokenization and OTP waits), and three bets for Mastercard, led by passkeys.',
        'role': 'Independent',
        'year': '2026',
        'figure_label': 'Teardown',
        'doc_link': '/Mastercard-Checkout-Teardown.pdf',
        'doc_label': 'Read the teardown',
        'case_page': False,
        'narrative': [],
        'pullQuote': '',
    },
    {
        'title': 'Passkeys for Card Checkout',
        'slug': 'passkeys-card-checkout',
        'track': 'strategy',
        'tag': 'PRD',
        'deck': 'A PRD that picks up the teardown’s top bet: offer a passkey right after a successful OTP card payment, so the next payment takes one fingerprint instead of an SMS wait.',
        'role': 'Independent',
        'year': '2026',
        'cover_metric': '+5 pts',
        'cover_label': 'Card checkout success vs OTP · pilot target',
        'figure_label': 'PRD',
        'doc_link': '/Passkeys-Card-Checkout-PRD.pdf',
        'doc_label': 'Read the PRD',
        'case_page': False,
        'narrative': [],
        'pullQuote': '',
    },
    {
        'title': 'First SIP',
        'slug': 'first-sip',
        'track': 'strategy',
        'tag': 'Concept',
        'deck': 'A UX case study for first-time investors who finish KYC but never start a SIP: a goal-first start, a short fund list with visible criteria, and money shown in rupees rather than percentages.',
        'role': 'Independent',
        'year': '2026',
        'figure_label': 'UX case study (concept)',
        'doc_link': '/First-SIP-UX-Case-Study.pdf',
        'doc_label': 'Read the case study',
        'case_page': False,
        'narrative': [],
        'pullQuote': '',
    },
    {
        'title': 'ChatGPT Voice Adoption',
        'slug': 'chatgpt-voice-adoption',
        'track': 'strategy',
        'tag': 'PRD',
        'deck': 'A PRD for ChatGPT voice among Indian university students: about 95% know it exists, about 11% use it regularly.',
        'role': 'NextLeap Fellowship',
        'year': '2026',
        'cover_metric': '11% → 25%',
        'cover_label': 'Voice-to-query · 90 days',
        'figure_label': 'PRD',
        'doc_link': '/chatGPT_PRD.pdf',
        'doc_label': 'Read the PRD',
        'narrative': [
            'Among Indian university students, awareness of ChatGPT voice is about 95%. Habitual usage stays near 11%.',
            'The PRD proposes Whisper Mode and a Technical Trust Buffer.',
            'Success metrics: voice-to-query ratio from 11% to 25% in 90 days, L7 stickiness up 15% by day 90, and word error rate under 5% on technical terms.',
        ],
        'pullQuote': 'Two causes: students feel awkward speaking to it in shared spaces, and don’t trust it with STEM terms.',
    },
    {
        'title': 'Goodreads Quick Log',
        'slug': 'goodreads-quick-log',
        'track': 'strategy',
        'tag': 'PRD',
        'deck': 'A PRD and teardown for Quick Log, a widget that cuts logging from 7 steps to 2.',
        'role': 'Independent',
        'year': '2026',
        'cover_metric': '+15%',
        'cover_label': 'North star · DAU logging YoY',
        'figure_label': 'PRD & teardown',
        'doc_link': '/Goodreads-PRD.pdf',
        'doc_label': 'Read the PRD',
        'more_links': [
            {'label': 'Teardown', 'href': '/Goodreads-ProductTeardown.pdf'},
        ],
        'narrative': [
            '4 of 6 interviewees log their reading progress after the fact.',
            'Quick Log cuts that logging from 7 steps to 2.',
            'The north star is DAU logging, up 15% year over year. The counter-metric, review conversion rate, is held flat.',
        ],
        'pullQuote': 'Readers want to log progress, but nothing in the feed prompts them to.',
    },
]

NOW_BUILDING = {
    'title': 'GeoBehaviour',
    'tag': '0→1',
    'role': 'Independent',
    'year': '2026–present',
    'stack': 'Python, SQL, Maps API',
    'narrative': [
        'Small businesses in Indian cities have no reliable data on local demand, and surveys only capture what people say they will do.',
        'I’m building a geo-analytics platform that estimates demand from foot traffic, search trends and review patterns.',
    ],
}


def _text(text):
    return {'text': text, 'todo': None}


def _todo(hint):
    return {'text': None, 'todo': hint}


def _figure(project):
    if not project.get('cover_metric'):
        return None
    return {
        'metric': project['cover_metric'],
        'label': project.get('cover_label') or '',
    }


def _doc(project, todo):
    href = project.get('doc_link')
    return {'label': 'Deck or PRD', 'href': href, 'note': None, 'todo': None if href else todo}


def case_sections(project):
    """Case-study sections using only copy already stored on the case file."""
    slug = project['slug']
    narrative = project['narrative']
    quote = project['pullQuote']
    live = project.get('link')
    built = project.get('tag') == 'Built'
    links = []
    if live or built:
        links.append({
            'label': 'Live demo',
            'href': live,
            'note': project.get('link_note'),
            'todo': None if live else 'add the live demo link.',
        })
    for extra in project.get('more_links', []):
        if extra['href'] != project.get('doc_link'):
            links.append({'label': extra['label'], 'href': extra['href'], 'note': None, 'todo': None})
    if built:
        links.append({
            'label': 'GitHub',
            'href': None,
            'note': None,
            'todo': 'add the GitHub URL.',
        })

    if slug == 'blinkit-discovery-engine-pehli-baar':
        problem = (
            'Shoppers keep buying from the same few categories on Blinkit. '
            'The fellowship brief asked why, and what stops them exploring new ones.'
        )
        links.append(_doc(project, 'add the fellowship deck link.'))
        return {
            'tldr': [
                {'label': 'Problem', **_text(problem)},
                {'label': 'What I did', **_text(
                    'Built an AI research engine over 4,876 reviews and posts, then turned its main finding into '
                    'Pehli Baar, a concept MVP that protects a first order in a new category.'
                )},
                {'label': 'Result', **_text(
                    'Part of the fellowship work that made me a NextLeap Top Fellow: 223.13 of 300, against a 208.57 cutoff.'
                )},
            ],
            'context': [problem, narrative[1]],
            'research': [
                {'label': 'Sources', **_text('Google Play (3,600 items), Reddit (915) and the App Store (250).')},
                {'label': 'Sample size', **_text('4,876 collected, 3,256 usable, 1,582 with shopping-behavior signal.')},
                {'label': 'Method', **_text(
                    'An LLM pipeline filtered items for shopping-behavior relevance and tagged each with one or more '
                    'of 11 themes: 2,264 labels across 1,582 items.'
                )},
            ],
            'insight': quote,
            'solution': [narrative[2]],
            'not_built': [
                'The first version’s product-matching features: image matching, dupe finding and scene recreation. '
                'The research showed shoppers rarely talk about discovering products, so the MVP leaves them out.',
            ],
            'not_built_todo': None,
            'metrics': [],
            'metrics_figure': None,
            'metrics_todo': "add what you measured, or how you'd measure success.",
            'tradeoffs': [
                'Theme audits so far compare the LLM with a written rubric, not independent human labels, '
                'so they are sanity checks rather than proof.',
                'Review text over-represents complaints, so theme counts overstate dissatisfaction.',
            ],
            'tradeoffs_todo': "add what's next.",
            'links': links,
        }

    if slug == 'spotify-review-analysis-taste-bridge':
        links.append(_doc(project, 'add the graduation deck link.'))
        return {
            'tldr': [
                {'label': 'Problem', **_text(
                    "Reviews didn't ask for more recommendations. They described replaying the same songs."
                )},
                {'label': 'What I did', **_text(
                    'I scraped App Store, Play Store and Reddit reviews to find out why before designing anything, then built Unstick: '
                    'pick an activity, set a novelty dial and get a five-track path from familiar to new.'
                )},
                {'label': 'Result', **_text(narrative[3])},
            ],
            'context': [
                "Reviews didn't ask for more recommendations. They described replaying the same songs.",
                narrative[1],
            ],
            'research': [
                {'label': 'Sources', **_text('App Store, Play Store, and Reddit reviews.')},
                {'label': 'Sample size', **_todo('add how many reviews were scraped.')},
                {'label': 'Method', **_text(
                    'Scraped App Store, Play Store and Reddit reviews and grouped the reasons people gave for listening to the same music.'
                )},
            ],
            'insight': quote,
            'solution': [narrative[2], narrative[3]],
            'not_built': [
                'A full library reset or a new recommendations feed. Unstick changes one session and leaves the rest of the library as it is.',
            ],
            'not_built_todo': None,
            'metrics': [],
            'metrics_figure': None,
            'metrics_todo': "add what you measured, or how you'd measure success.",
            'tradeoffs': [],
            'tradeoffs_todo': "add the trade-offs and what's next.",
            'links': links,
        }

    if slug == 'groww-weekly-review-pulse':
        links.append(_doc(project, 'add the deck or PRD link.'))
        return {
            'tldr': [
                {'label': 'Problem', **_text(
                    'Product teams get more reviews than they can read, and need to know each week what is broken.'
                )},
                {'label': 'What I did', **_text(
                    'I scraped 1,499 Groww reviews and built a pipeline that handles Hindi text, emoji-only posts and one-word ratings.'
                )},
                {'label': 'Result', **_text(narrative[1])},
            ],
            'context': [
                'Product teams get more reviews than they can read, and need to know each week what is broken.',
            ],
            'research': [
                {'label': 'Sources', **_text('Groww app reviews.')},
                {'label': 'Sample size', **_text('1,499')},
                {'label': 'Method', **_text(
                    'I scraped 1,499 Groww reviews and built a pipeline that handles Hindi text, emoji-only posts and one-word ratings.'
                )},
            ],
            'insight': quote,
            'solution': [narrative[1]],
            'not_built': [],
            'not_built_todo': 'add what you chose not to build and why.',
            'metrics': [
                'Classifies reviews into themes with 84% accuracy.',
                'Turns 1,499 reviews into a weekly brief a PM can read in under 30 seconds.',
                'No manual steps after the first build.',
            ],
            'metrics_figure': None,
            'metrics_todo': None,
            'tradeoffs': [],
            'tradeoffs_todo': "add the trade-offs and what's next.",
            'links': links,
        }

    if slug == 'hdfc-mf-faq-chatbot':
        links.append(_doc(project, 'add the deck or PRD link.'))
        return {
            'tldr': [
                {'label': 'Problem', **_text(
                    'HDFC MF documents are long and hard to search, so investors end up reading whole PDFs to answer one question.'
                )},
                {'label': 'What I did', **_text(
                    'I chunked and embedded FAQ documents, built a retrieval pipeline, and wrapped it in Streamlit so users can query in plain English.'
                )},
                {'label': 'Result', **_text('Answered 26 of 30 real investor questions correctly in testing.')},
            ],
            'context': [narrative[0]],
            'research': [
                {'label': 'Sources', **_text('FAQ documents.')},
                {'label': 'Sample size', **_todo('add how many FAQ documents were used.')},
                {'label': 'Method', **_text(
                    'I chunked and embedded FAQ documents, built a retrieval pipeline, and wrapped it in Streamlit so users can query in plain English.'
                )},
            ],
            'insight': quote,
            'solution': [
                'I chunked and embedded FAQ documents, built a retrieval pipeline, and wrapped it in Streamlit so users can query in plain English.',
            ],
            'not_built': [],
            'not_built_todo': 'add what you chose not to build and why.',
            'metrics': ['26 of 30 real investor questions answered correctly in testing.'],
            'metrics_figure': None,
            'metrics_todo': None,
            'tradeoffs': [
                'Next: show the source for each answer, so users can check it.',
            ],
            'tradeoffs_todo': 'add the trade-offs.',
            'links': links,
        }

    if slug == 'chatgpt-voice-adoption':
        links.append(_doc(project, 'add the PRD link.'))
        return {
            'tldr': [
                {'label': 'Problem', **_text(narrative[0])},
                {'label': 'What I did', **_text(narrative[1])},
                {'label': 'Result', **_todo('add the result for this case.')},
            ],
            'context': [narrative[0]],
            'research': [
                {'label': 'Sources', **_todo('add the research sources.')},
                {'label': 'Sample size', **_todo('add the sample size.')},
                {'label': 'Method', **_todo('add the research method.')},
            ],
            'insight': quote,
            'solution': [narrative[1]],
            'not_built': [],
            'not_built_todo': 'add what you chose not to build and why.',
            'metrics': [narrative[2]],
            'metrics_figure': _figure(project),
            'metrics_todo': None,
            'tradeoffs': [],
            'tradeoffs_todo': "add the trade-offs and what's next.",
            'links': links,
        }

    if slug == 'goodreads-quick-log':
        links.append(_doc(project, 'add the PRD link.'))
        return {
            'tldr': [
                {'label': 'Problem', **_text(narrative[0])},
                {'label': 'What I did', **_text(narrative[1])},
                {'label': 'Result', **_todo('add the result for this case.')},
            ],
            'context': [narrative[0]],
            'research': [
                {'label': 'Sources', **_todo('add the research sources.')},
                {'label': 'Sample size', **_todo('add the sample size.')},
                {'label': 'Method', **_todo('add the research method.')},
            ],
            'insight': quote,
            'solution': [narrative[1]],
            'not_built': [],
            'not_built_todo': 'add what you chose not to build and why.',
            'metrics': [narrative[2]],
            'metrics_figure': _figure(project),
            'metrics_todo': None,
            'tradeoffs': [
                'The counter-metric, review conversion rate, is held flat.',
            ],
            'tradeoffs_todo': "add what's next.",
            'links': links,
        }

    if slug == 'fleet-desk':
        return {
            'tldr': [
                {'label': 'Problem', **_text(
                    'The owner’s monthly summary left out maintenance and driver salaries, so a month that looked '
                    'profitable was actually a loss.'
                )},
                {'label': 'What I did', **_text(
                    'Traced 237 trips, defined the P&L and payroll rules, and built an agent and then a multi-fleet app '
                    'that start from drivers’ Hinglish WhatsApp messages.'
                )},
                {'label': 'Result', **_text(
                    'Flagged 29 odometer anomalies in the first month, and payroll matched the fleet’s own sheet for '
                    'every driver. It is in use, not yet at scale.'
                )},
            ],
            'context': [narrative[0]],
            'research': [
                {'label': 'Sources', **_text('Drivers’ WhatsApp trip messages and the fleet’s Excel records.')},
                {'label': 'Sample size', **_text('237 trips across 11 trucks.')},
                {'label': 'Method', **_text(
                    'Traced every trip from message to monthly summary and reconciled the totals against the fleet’s '
                    'own records, explaining each gap.'
                )},
            ],
            'insight': quote,
            'solution': [narrative[1], narrative[2]],
            'not_built': [
                'A driver app. Drivers already reported every trip on WhatsApp, so the product starts from those '
                'messages instead of asking for a new habit.',
                'Replacing Excel. The fleet kept its sheet, and Fleet Desk reconciled against it.',
            ],
            'not_built_todo': None,
            'metrics': [
                '29 odometer anomalies flagged in the first month.',
                'AI-generated payroll checked until it matched the fleet’s existing sheet for every driver.',
            ],
            'metrics_figure': _figure(project),
            'metrics_todo': None,
            'tradeoffs': [
                'How salary is counted, before or after advances and with or without the spare driver, is the '
                'owner’s call, so Fleet Desk shows both totals.',
                'I didn’t trust the LLM with money: every parsed trip goes through odometer and total checks before '
                'it reaches P&L or payroll.',
                'Status: in use, not yet at scale. Each fleet’s data is kept separate, so more fleets can be added '
                'without changing the product.',
            ],
            'tradeoffs_todo': None,
            'links': [],
        }

    if slug == 'order-desk':
        return {
            'tldr': [
                {'label': 'Problem', **_text(
                    'Dealer orders arrived on WhatsApp in Hinglish, and delays and mistakes crept in between order '
                    'intake, loading, billing and credit collection.'
                )},
                {'label': 'What I did', **_text(
                    'Mapped the order-to-payment flow and built a prototype order book with load-before-bill checks '
                    'and credit reminders.'
                )},
                {'label': 'Result', **_text(
                    'A working prototype, a one-month pilot scoped with success measures, and a 12-page user guide.'
                )},
            ],
            'context': [narrative[0]],
            'research': [
                {'label': 'Sources', **_text('Dealer WhatsApp orders and the team’s order, loading and billing steps.')},
                {'label': 'Sample size', **_todo('add how many orders or dealers you studied.')},
                {'label': 'Method', **_text(
                    'Process mapping across order intake, loading, billing and credit collection to locate delays and errors.'
                )},
            ],
            'insight': quote,
            'solution': [narrative[1]],
            'not_built': [],
            'not_built_todo': 'add what you chose not to build and why.',
            'metrics': [
                'Pilot success measures: time per entry, errors caught, and willingness to pay.',
            ],
            'metrics_figure': None,
            'metrics_todo': None,
            'tradeoffs': [narrative[2]],
            'tradeoffs_todo': 'add pilot results once it runs.',
            'links': [],
        }

    if slug == 'lt-issue-tracker':
        return {
            'tldr': [
                {'label': 'Problem', **_text(narrative[0])},
                {'label': 'What I did', **_text(
                    'Prioritized and shipped 8 core features with stakeholders, designed role-based permissions around '
                    'real roles, and added automated reminders with live status.'
                )},
                {'label': 'Result', **_text(
                    'Adopted daily by 50+ engineering and operations users across 5 projects. Follow-up emails fell '
                    'from about 40 a week to under 10.'
                )},
            ],
            'context': [narrative[0]],
            'research': [
                {'label': 'Sources', **_text('Observing how teams chased open issues, plus stakeholder input.')},
                {'label': 'Sample size', **_text('50+ users across 5 projects.')},
                {'label': 'Method', **_text('Mapped every role’s access needs before development began.')},
            ],
            'insight': quote,
            'solution': [narrative[1], narrative[2]],
            'not_built': [],
            'not_built_todo': 'add what you chose not to build and why.',
            'metrics': [
                'Daily use by 50+ people across 5 projects.',
                'Follow-up emails: about 40 a week down to under 10.',
            ],
            'metrics_figure': _figure(project),
            'metrics_todo': None,
            'tradeoffs': [],
            'tradeoffs_todo': "add the trade-offs and what's next.",
            'links': [],
        }

    raise KeyError(slug)
