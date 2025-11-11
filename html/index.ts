import * as crypto from "crypto";
import path from "path";

const hashString = async (
  string: string,
  secret: string // secret key
): Promise<string> => {
  const hmac = crypto.createHmac('sha256', secret);
  hmac.update(string);
  return hmac.digest('hex');
};

type TokenDetails = {
    code: string;
    expiresAt: string;
};

type TokenData = {
    currency: string;
    token: TokenDetails;
    hash: string;
    locale: string;
    solutions: string[];
    query: {
        q: string;
        id: string;
    };
    tgrsId: number;
    name: string;
    language: string;
};

type HashTokenResponse = {
    data: {
        [locale: string]: {
            [currency: string]: TokenData;
        };
    };
};

const server = Bun.serve({
    port: 3000,
    async fetch(req) {
        const url = new URL(req.url);

        if (url.pathname === "/") {
            // Serve the index.html file
            const filePath = path.join(import.meta.dir, "index.html");
            const file = Bun.file(filePath);
            return new Response(file, {
                headers: { "Content-Type": "text/html" },
            });
        }

        if (url.pathname === "/booking") {
            const filePath = path.join(import.meta.dir, "booking.html");
            const file = Bun.file(filePath);
            return new Response(file, {
                headers: { "Content-Type": "text/html" },
            });
        }

        if (url.pathname === "/api/token") {
            const clientKey = process.env.WIDGET_CLIENT_KEY;
            const clientSecret = process.env.WIDGET_CLIENT_SECRET;
            const authBaseUrl = process.env.AUTH_BASE_URL;

            if (!clientKey || !clientSecret || !authBaseUrl) {
                console.error("Missing Elife widget environment variables");
                return new Response(JSON.stringify({ error: "Missing Elife widget environment variables" }), { status: 500, headers: { "Content-Type": "application/json" } });
            }

            const token = btoa(`${clientKey}:${clientSecret}`);

            try {
                const response = await fetch(`${authBaseUrl}/oauth/token`, {
                    method: "POST",
                    headers: {
                        Authorization: `Basic ${token}`,
                    },
                    body: new URLSearchParams({
                        grant_type: "client_credentials",
                    }),
                });

                const responseBodyText = await JSON.parse(await response.text());
                const payload = await req.json();

                const payload_hash = await hashString(JSON.stringify(payload), clientSecret);

                const responsePayload = {
                    payload_hash,
                    auth_token: responseBodyText.access_token,
                }

                return new Response(JSON.stringify({
                    responsePayload,
                }), {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

            } catch (error) {
                console.error("Error initializing Elife widget:", error);
                return new Response(JSON.stringify({ error: "Error initializing Elife widget" }), { status: 500, headers: { "Content-Type": "application/json" } });
            }
        }

        return new Response("Not Found", { status: 404 });
    },
    error(error) {
        console.error(error);
        return new Response("An unexpected error occurred.", { status: 500 });
    }
});

console.log(`Server running at http://localhost:${server.port}`);