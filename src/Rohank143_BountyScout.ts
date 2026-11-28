import axios from 'axios';

interface Bounty {
    title: string;
    repository: string;
    comments: number;
    lastUpdated: string;
    link: string;
}

const bountyScanResults: Bounty[] = [
    {
        title: "[F-19] Correct a game's variant through MCP",
        repository: "kete1987/poker-bankroll",
        comments: 0,
        lastUpdated: "2026-11-26T14:49:31Z",
        link: "https://github.com/kete1987/poker-bankroll/issues/146"
    },
    {
        title: "Eastern Arabic Numerals and brackets rendered incorrectly in Arabic script text",
        repository: "LadybirdBrowser/ladybird",
        comments: 2,
        lastUpdated: "2026-11-26T14:49:15Z",
        link: "https://github.com/LadybirdBrowser/ladybird/issues/14018"
    },
    {
        title: "🎯 Bounty Alert: 5 New Opportunityies found",
        repository: "dev-kp-eloper/BountyScout",
        comments: 0,
        lastUpdated: "2026-11-26T14:48:24Z",
        link: "https://github.com/dev-kp-eloper/BountyScout/issues/1807"
    },
    {
        title: "# Round 2: Multi-Step Self-Liquidation Drains 98.71% of Insurance Pool ($69.10 / $70)",
        repository: "aeyakovenko/percolator-cli",
        comments: 1,
        lastUpdated: "2026-11-26T14:47:41Z",
        link: "https://github.com/aeyakovenko/percolator-cli/issues/103"
    },
    {
        title: "[Decision] Anthropic Cyber Verification Program: is it worth applying?",
        repository: "ankitsingh015/HuntMCP",
        comments: 0,
        lastUpdated: "2026-11-26T14:46:44Z",
        link: "https://github.com/ankitsingh015/HuntMCP/issues/189"
    },
    {
        title: "gofrantic.com priced per call, settled on the XRP Ledger",
        repository: "runxhq/runx",
        comments: 0,
        lastUpdated: "2026-11-26T14:45:45Z",
        link: "https://github.com/runxhq/runx/issues/588"
    },
    {
        title: "feat(tutorial): bundle progressive 3-pill canonical tutorial pack in Daggerfall",
        repository: "JerbilX/RPQuests",
        comments: 0,
        lastUpdated: "2026-11-26T14:41:26Z",
        link: "https://github.com/JerbilX/RPQuests/issues/247"
    },
    {
        title: "ci/plonk_kzg: Fix transcript chunk boundary check and grand-product coset shift witness - Reward $175 USDC",
        repository: "IES-BoilerRoom/zk-plonk-transcript-verifier",
        comments: 3,
        lastUpdated: "2026-11-26T13:18:07Z",
        link: "https://github.com/IES-BoilerRoom/zk-plonk-transcript-verifier/issues/1"
    }
];

const notifyBountyAlerts = async () => {
    try {
        const response = await axios.post('https://api.your-notification-service.com/notify', {
            bounties: bountyScanResults
        });
        console.log('Bounty alerts sent successfully:', response.data);
    } catch (error) {
        console.error('Error sending bounty alerts:', error);
    }
};

notifyBountyAlerts();