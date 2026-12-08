// Neon over HTTP, without the @neondatabase/serverless package.
// A batch of queries runs as one transaction and rolls back on the first error.

function endpoint(connectionString) {
  const { hostname } = new URL(connectionString);
  return `https://${hostname.replace(/^[^.]+\./, "api.")}/sql`;
}

async function post(body, extraHeaders = {}) {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  const response = await fetch(endpoint(connectionString), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Neon-Connection-String": connectionString,
      ...extraHeaders,
    },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `database error ${response.status}`);
    error.code = data.code;
    throw error;
  }
  return data;
}

export async function query(text, params = []) {
  const data = await post({ query: text, params });
  return data.rows;
}

export async function transaction(queries) {
  const data = await post(
    { queries: queries.map(([text, params = []]) => ({ query: text, params })) },
    { "Neon-Batch-Isolation-Level": "ReadCommitted" },
  );
  return data.results.map((result) => result.rows);
}

let schemaReady;

export function ensureSchema() {
  schemaReady ??= transaction([
    [
      `create table if not exists bids (
        id bigserial primary key,
        amount integer not null check (amount > 0),
        chosen_name text not null,
        full_name text not null,
        phone text not null,
        email text not null,
        national_id text not null,
        lang text not null default 'he',
        status text not null default 'pending' check (status in ('pending', 'confirmed', 'rejected')),
        payment_ref text,
        created_at timestamptz not null default now(),
        confirmed_at timestamptz
      )`,
    ],
    ["create index if not exists bids_confirmed_amount on bids (amount desc) where status = 'confirmed'"],
    ["alter table bids add column if not exists payment_tx text"],
  ]).catch((error) => {
    schemaReady = undefined;
    throw error;
  });
  return schemaReady;
}
