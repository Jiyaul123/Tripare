const BASE_V5 = 'https://api.spacexdata.com/v5';
const BASE_V4 = 'https://api.spacexdata.com/v4';


export type Launch = {
    id: string;
    name: string;             
    date_utc: string;
    success: boolean | null;
    upcoming: boolean;
    links: { patch?: { small?: string | null; large?: string | null }; flickr?: { original: string[] } };
    launchpad: string;          
};


export type Launchpad = {
    id: string;
    name: string;
    locality: string;
    region: string;
    latitude: number;
    longitude: number;
    details?: string | null;
    launches?: string[];
};

export type LaunchPage = {
    docs: Launch[];
    hasNextPage: boolean;
    nextPage: number | null;
};

export async function fetchLaunches(page: number, pageSize = 20, search?: string): Promise<LaunchPage> {
    const q: any = {};
    if (search && search.trim()) {
        // Case‑insensitive name search
        q.name = { $regex: search.trim(), $options: 'i' };
    }
    const body = {
        query: q,
        options: {
            page,
            limit: pageSize,
            sort: { date_utc: -1 },
            select: ['name', 'date_utc', 'success', 'upcoming', 'links', 'launchpad']
        }
    };
    const res = await fetch(`${BASE_V5}/launches/query`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error(`Failed to load launches (${res.status})`);
    const json = await res.json();
    return { docs: json.docs, hasNextPage: json.hasNextPage, nextPage: json.nextPage };
}

export async function fetchLaunchById(id: string): Promise<Launch> {
    const res = await fetch(`${BASE_V5}/launches/${id}`);
    if (!res.ok) throw new Error(`Launch not found`);
    return res.json();
}

export async function fetchLaunchpad(id: string): Promise<Launchpad> {
    const res = await fetch(`${BASE_V4}/launchpads/${id}`);
    if (!res.ok) throw new Error(`Launchpad not found`);
    return res.json();
}