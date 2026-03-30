// Apify SDK - toolkit for building Apify Actors (Read more at https://docs.apify.com/sdk/js/)
import { Actor } from 'apify';
// Crawlee - web scraping and browser automation library (Read more at https://crawlee.dev)
import { CheerioCrawler } from '@crawlee/cheerio';

// The init() call configures the Actor to correctly work with the Apify-provided environment
await Actor.init();

// Structure of input is defined in INPUT_SCHEMA.json
const { url = 'https://apify.com' } = (await Actor.getInput()) ?? {};

const crawler = new CheerioCrawler({
    async requestHandler({ $, request }) {
        const results = [];

        $('img').each((_, el) => {
            results.push({
                src: $(el).attr('src') || 'no src',
                alt: $(el).attr('alt') ?? 'MISSING',
            });
        });

        await Actor.pushData(results);
    },
});

await crawler.run([url]);

// Gracefully exit the Actor process
await Actor.exit();
