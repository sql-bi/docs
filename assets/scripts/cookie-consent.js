"use strict";
/**
 * Runs the full OKVIZ cookie catalog with the site's identity and policy links.
 * @param {HTMLScriptElement} script Script element carrying the site configuration.
 */
async function initializeCookieConsent(script) {
    if (typeof CookieConsent === "undefined") {
        console.error("Cookie consent library is unavailable.");
        return;
    }
    const company = document.createElement("span");
    company.textContent = script.dataset.company || document.title;
    const siteName = company.innerHTML;
    const thirdPartyCount = 5;
    const policyLinks = [];
    for (const [href, label] of [[script.dataset.cookiePolicyUrl, "Cookie Policy"], [script.dataset.privacyUrl, "Privacy Policy"]]) {
        if (!href) {
            continue;
        }
        const url = new URL(href, window.location.href);
        if (url.protocol === "https:" || url.protocol === "http:") {
            const link = document.createElement("a");
            link.href = url.href;
            link.textContent = label;
            policyLinks.push(link.outerHTML);
        }
    }
    const mainCookieMessage = `We (${siteName}) and selected third parties (${thirdPartyCount}) use cookies or similar technologies to provide a more personalized browsing experience, analyze site usage, deliver relevant ads, and enable social media features. These small data files help us remember your preferences, measure the effectiveness of our campaigns, and enhance overall site functionality.`;
    const cookieConfig = {
        necessary: {
            name: "Strictly Necessary",
            description: "Strictly necessary cookies allow core website functionality such as user login and account management. The website cannot be used properly without strictly necessary cookies.",
            cookies: [
                {
                    name: "cc_cookie",
                    provider: siteName,
                    expiration: "6 months",
                    description: "Used to remember the user's choice regarding cookies on the site. It stores the user's consent to the use of cookies, ensuring that the cookie banner does not reappear on subsequent visits."
                },
                {
                    name: "cc_required",
                    provider: siteName,
                    expiration: "1 month",
                    description: "Used to remember if the cookie consent is required, according to the user location.",
                },
                {
                    name: "sid",
                    provider: siteName,
                    expiration: "Session",
                    description: "Used to maintain the user's session state, allowing the server to recognize the user and provide a consistent experience across different pages."
                },
                {
                    name: "wordpress_logged_in_*",
                    provider: siteName,
                    expiration: "Session",
                    description: "Help WordPress determine if the user is logged in."
                },
                {
                    name: "wordpress_sec_*",
                    provider: siteName,
                    expiration: "Session",
                    description: "Help WordPress determine if the user is logged in and to provide security features for logged-in users."
                },
                {
                    name: "*okviz.session_data",
                    provider: siteName,
                    expiration: "Session or 30 days",
                    description: "Required for user authentication. It stores essential data for maintaining the user's authenticated session, allowing them to stay logged in and access protected resources without interruption. Depending on the implementation, it may persist for the duration of the session or for a longer period (e.g., 30 days) to enable 'remember me' functionality."
                },
                {
                    name: "*okviz.session_token",
                    provider: siteName,
                    expiration: "Session",
                    description: "Required for session recovery and security, allowing users to maintain their session even in case of interruptions."
                },
                {
                    name: "okviz-index*, react-resizable-panels:*",
                    provider: siteName,
                    expiration: "1 year",
                    description: "Used to store the user's preferences and settings for the OKVIZ Index, allowing for a personalized experience across sessions."
                },
                {
                    name: "out",
                    provider: siteName,
                    expiration: "1 hour",
                    description: "User authentication token used by content API."
                },
                {
                    name: "WFESessionId",
                    provider: "Microsoft",
                    expiration: "Session",
                    description: "Used to keep track of a user's session, ensuring that requests within the session are routed to the same system for a consistent user experience."
                },
                {
                    name: "VISITOR_PRIVACY_METADATA",
                    provider: "Google",
                    expiration: "6 months",
                    description: "Used to store the user's consent and privacy choices for their interaction with the site. It records data on the visitor's consent regarding various privacy policies and settings, ensuring that their preferences are honored in future sessions."
                },
                {
                    name: "woocommerce_items_in_cart",
                    provider: siteName,
                    expiration: "Session",
                    description: "Helps WooCommerce determine when cart contents/data changes."
                },
                {
                    name: "woocommerce_cart_hash",
                    provider: siteName,
                    expiration: "Session",
                    description: "Helps WooCommerce determine when cart contents/data changes."
                },
                {
                    name: "wp_woocommerce_session_*",
                    provider: siteName,
                    expiration: "2 days",
                    description: "Cookies with this prefix are used by WooCommerce to keep user session active."
                },
                {
                    name: "wordpress_test_cookie",
                    provider: siteName,
                    expiration: "Session",
                    description: "Used to tests whether or not the browser has cookies enabled."
                },
                {
                    name: "wp-settings-*",
                    provider: siteName,
                    expiration: "1 year",
                    description: "Used to customize the main site interface for logged-in users."
                },
                {
                    name: "wpcaptcha_*, wp_captcha_*",
                    provider: siteName,
                    expiration: "Session",
                    description: "Used to store the user's CAPTCHA verification status, ensuring that the user has completed the CAPTCHA challenge before submitting forms."
                },
                {
                    name: "PHPSESSID",
                    provider: siteName,
                    expiration: "Session",
                    description: "Used to establish a user session and to pass state data via a temporary cookie, which is commonly referred to as a session cookie."
                },
                {
                    name: "ARRAffinity*",
                    provider: "Microsoft",
                    expiration: "Session",
                    description: "Used to ensure that requests from one visitor browsing session are always handled by the same server in the cluster, which is important for load balancing and session management."
                },
                {
                    name: "VstsSession",
                    provider: "Microsoft",
                    expiration: "Session",
                    description: "Used to maintain the user's session state in the Power BI service, ensuring that requests within the session are routed to the same system for a consistent user experience."
                },
                {
                    name: "SpsAuthenticatedUser",
                    provider: "Microsoft",
                    expiration: "Session",
                    description: "Used to identify authenticated users in the Power BI service, allowing for personalized experiences and access to user-specific data."
                },
                {
                    name: "player_clearance",
                    provider: "Vimeo",
                    expiration: "7 days",
                    description: "Protects the embedded video player against automated abuse."
                },
                {
                    name: "__cf_bm",
                    provider: "Vimeo (Cloudflare)",
                    expiration: "30 minutes",
                    description: "Distinguishes automated traffic to protect Vimeo's player."
                },
                {
                    name: "_cfuvid",
                    provider: "Vimeo (Cloudflare)",
                    expiration: "Session",
                    description: "Applies request limits to visitors accessing Vimeo's player."
                },
                {
                    name: "cf_clearance",
                    provider: "Vimeo (Cloudflare)",
                    expiration: "1 year",
                    description: "Remembers successful security checks for Vimeo's player."
                }
            ]
        },
        functionality: {
            name: "Functionality",
            description: "Functionality cookies are used to remember visitor information on the website, e.g. language, timezone, enhanced content.",
            cookies: [
                {
                    name: "manifests.*",
                    provider: "Microsoft",
                    expiration: "Session",
                    description: "Used to manage the loading of resources and scripts for the Power BI service, ensuring that the correct versions are served to users.",
                    autoClear: /^manifests\./
                },
                {
                    name: "LVSTORAGE",
                    provider: "Microsoft",
                    expiration: "Session",
                    description: "Used to store user preferences and settings for the Power BI service, allowing for a personalized experience across sessions.",
                    autoClear: true
                },
                {
                    name: "m",
                    provider: "Stripe",
                    expiration: "2 years",
                    description: "Used for performance and optimization of Stripe payment processing services, facilitating caching of content on the browser to make pages load faster.",
                    autoClear: true
                },
                {
                    name: "__stripe_mid",
                    provider: "Stripe",
                    expiration: "1 year",
                    description: "Set by Stripe to distinguish users and enable secure payment processing during interactions with the website.",
                    autoClear: true
                },
                {
                    name: "__stripe_sid",
                    provider: "Stripe",
                    expiration: "30 minutes",
                    description: "Set by Stripe to manage and process payments securely, allowing temporary storage of session related information during a user's visit to the website.",
                    autoClear: true
                },
                {
                    name: "1",
                    provider: "Stripe",
                    expiration: "Session",
                    description: "Used to test whether sessionStorage is available in the browser or whether fallback mechanisms are needed for basic functions.",
                    autoClear: true
                },
                {
                    name: "_ab, _mf, id",
                    provider: "Stripe",
                    expiration: "Session",
                    description: "Used for fraud prevention purposes and helps Stripe assess the risk associated with an attempted transaction.",
                    autoClear: /^(_ab|_mf|id)$/
                },
                {
                    name: "_m",
                    provider: "Stripe",
                    expiration: "2 years",
                    description: "Used for fraud detection and helps Stripe assess the risk associated with an attempted transaction on your website.",
                    autoClear: true
                },
                {
                    name: "__cf_bm",
                    provider: "hCaptcha",
                    expiration: "30 minutes",
                    description: "Used by hCaptcha to protect the payment process from malicious bots and automated traffic.",
                    autoClear: true
                },
                {
                    name: `<i>Other Stripe Cookies</i>`,
                    provider: "Stripe",
                    expiration: "Varies",
                    description: `Stripe may set additional cookies to manage user sessions, preferences, and security features. <a href="https://stripe.com/en-it/cookie-settings" class="cta">All Stripe Cookies</a>`
                },
                {
                    name: "player",
                    provider: "Vimeo",
                    expiration: "1 year",
                    description: "Remembers playback settings, including volume, quality, and captions."
                },
                {
                    name: "flags",
                    provider: "Vimeo",
                    expiration: "1 year",
                    description: "Records player features enabled by the video owner."
                },
                {
                    name: "[clip_id]_password",
                    provider: "Vimeo",
                    expiration: "Session",
                    description: "Remembers an encoded password for a password-protected video."
                },
                {
                    name: "[webinar_uuid]_webinar_registrant",
                    provider: "Vimeo",
                    expiration: "7 days",
                    description: "Recognizes a visitor who registered for a webinar."
                },
                {
                    name: "lc_[hash]",
                    provider: "Vimeo",
                    expiration: "7 days",
                    description: "Recognizes a visitor who completed a video registration form."
                }
            ]
        },
        performance: {
            name: "Performance",
            description: "Performance cookies are used to see how visitors use the website, e.g. analytics cookies. Those cookies cannot be used to directly identify a certain visitor.",
            cookies: [
                {
                    name: "lid",
                    provider: siteName,
                    expiration: "1 year",
                    description: "Used to track the user's interaction with the site.",
                    autoClear: true
                },
                {
                    name: "_ga*",
                    provider: "Google",
                    expiration: "13 months",
                    description: "Cookies with this prefix are associated with Google Universal Analytics and are used to distinguish unique users by assigning a randomly generated number as a client identifier.",
                    autoClear: /^_ga/i
                },
                {
                    name: "ai_*",
                    provider: "Microsoft",
                    expiration: "30 minutes",
                    description: "Cookies with this prefix are associated with the Microsoft Application Insights software, which collects statistical usage and telemetry information for apps built on the Azure cloud platform.",
                    autoClear: /^ai_/i
                },
                {
                    name: "vuid",
                    provider: "Vimeo",
                    expiration: "2 years",
                    description: "Assigns a visitor identifier for the video owner's viewing analytics."
                }
            ]
        },
        targeting: {
            name: "Targeting",
            description: "Targeting cookies are used to identify visitors between different websites, e.g. content partners, banner networks. Those cookies may be used by companies to build a profile of visitor interests or show relevant ads on other websites.",
            cookies: [
                {
                    name: "__Secure-ROLLOUT_TOKEN",
                    provider: "Google",
                    expiration: "6 months",
                    description: "Used by YouTube to keep statistics of what videos from YouTube the user has seen.",
                    autoClear: true
                },
                {
                    name: "VISITOR_INFO1_LIVE",
                    provider: "Google",
                    expiration: "6 months",
                    description: "Set by YouTube to keep track of user preferences for YouTube videos embedded in sites; it can also determine whether the website visitor is using the new or old version of the YouTube interface.",
                    autoClear: true
                },
                {
                    name: "YSC",
                    provider: "Google",
                    expiration: "Session",
                    description: "Set by YouTube to track views of embedded videos.",
                    autoClear: true
                }
            ]
        }
    };
    await CookieConsent.run({
        autoShow: false,
        guiOptions: {
            consentModal: {
                layout: "box",
                position: "bottom left",
                equalWeightButtons: false
            },
            preferencesModal: {
                layout: "box",
                position: "right",
                equalWeightButtons: false,
                flipButtons: true
            }
        },
        categories: Object.fromEntries(Object.entries(cookieConfig).map(([key, category]) => [key, {
                readOnly: key === "necessary",
                enabled: key === "necessary",
                autoClear: {
                    cookies: category.cookies.filter((cookie) => cookie.autoClear).map((cookie) => ({
                        name: cookie.autoClear === true ? cookie.name : cookie.autoClear
                    }))
                }
            }])),
        language: {
            default: "en",
            autoDetect: "browser",
            translations: {
                en: {
                    consentModal: {
                        title: "This Website Uses Cookies",
                        description: mainCookieMessage,
                        acceptAllBtn: "Accept All",
                        acceptNecessaryBtn: "Reject All",
                        showPreferencesBtn: "Manage Preferences",
                        footer: policyLinks.join(" ")
                    },
                    preferencesModal: {
                        title: "Cookies Consent Preferences",
                        acceptAllBtn: "Accept All",
                        acceptNecessaryBtn: "Reject All",
                        savePreferencesBtn: "Save Preferences",
                        closeIconLabel: "Close",
                        serviceCounterLabel: "Service|Services",
                        sections: [
                            { description: `${mainCookieMessage} ${policyLinks.join(" ")}` },
                            ...Object.entries(cookieConfig).map(([key, category]) => ({
                                title: category.name,
                                description: category.description,
                                linkedCategory: key,
                                cookieTable: {
                                    headers: {
                                        name: "Name",
                                        domain: "Provider",
                                        expiration: "Expiration",
                                        description: "Description"
                                    },
                                    body: category.cookies.map((cookie) => ({
                                        name: cookie.name,
                                        domain: cookie.provider,
                                        expiration: cookie.expiration,
                                        description: cookie.description
                                    }))
                                }
                            }))
                        ]
                    }
                }
            }
        }
    });

    if (CookieConsent.validConsent()) {
        return;
    }

    let consentRequired = true;
    if (script.dataset.consentRequiredUrl) {
        const savedRequired = document.cookie.split(";").map((cookie) => cookie.trim()).find((cookie) => /^cc_required=[01]$/.test(cookie));
        if (savedRequired) {
            consentRequired = savedRequired === "cc_required=1";
        } else {
            try {
                const url = new URL(script.dataset.consentRequiredUrl, window.location.href);
                if (url.protocol !== "https:" && url.protocol !== "http:") {
                    throw new Error("Unsupported consent endpoint protocol.");
                }
                const response = await fetch(url, { credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(5000) });
                if (!response.ok) {
                    throw new Error("The consent endpoint returned an HTTP error.");
                }
                const result = await response.json();
                if (typeof result?.required !== "boolean") {
                    throw new Error("The consent endpoint must return a boolean required property.");
                }
                consentRequired = result.required;
                document.cookie = `cc_required=${consentRequired ? "1" : "0"}; Max-Age=2592000; Path=/; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
            } catch {
                console.warn("The location check failed. Cookie consent will be requested.");
            }
        }
    }

    // A visitor may have saved preferences while the location request was pending.
    if (!CookieConsent.validConsent()) {
        if (consentRequired) {
            CookieConsent.show(true);
        } else {
            CookieConsent.acceptCategory("all");
        }
    }
}
if (document.currentScript instanceof HTMLScriptElement) {
    void initializeCookieConsent(document.currentScript).catch((error) => {
        console.error("Cookie consent could not be initialized.", error);
    });
}
