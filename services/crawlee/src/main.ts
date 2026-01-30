// For more information, see https://crawlee.dev/
import { PlaywrightCrawler } from 'crawlee';

const crawler = new PlaywrightCrawler({
    maxRequestsPerCrawl: 1,
    headless: true,

    async requestHandler({ page, pushData, log }) {
        log.info('Loading Twitch VTuber directory…');

        // Wait for the directory container to exist
        await page.waitForSelector('[data-target="directory-container"] a[href]', {
            timeout: 30_000,
        });

        // Extract absolute Twitch channel URLs
        const channelUrls = await page.$$eval(
            '[data-target="directory-container"] a[href]',
            (anchors: HTMLAnchorElement[]) => {
                return Array.from(
                    new Set(
                        anchors
                            .map(a => a.href)
                            .filter(href => {
                                const url = new URL(href);

                                // Keep only top-level channel URLs
                                return (
                                    url.hostname === 'www.twitch.tv' &&
                                    url.pathname.split('/').length === 2 &&
                                    !url.pathname.startsWith('/directory')
                                );
                            })
                    )
                );
            }
        );

        log.info(`Found ${channelUrls.length} VTuber channels`);

        await pushData({
            tag: 'vtuber',
            channels: channelUrls,
        });
    },
});

await crawler.run([
    'https://www.twitch.tv/directory/all/tags/Vtuber',
]);
