create table reports(id uuid primary key default gen_random_uuid(), lines jsonb not null, created_at timestamptz default now());
create table leads(id uuid primary key default gen_random_uuid(), report_id uuid references reports, contact jsonb not null, intent text, created_at timestamptz default now());
create table counters(bucket text primary key, n int not null);
alter table reports enable row level security;
alter table leads enable row level security;
alter table counters enable row level security;
create function reserve(k text, ceiling int) returns boolean language sql as $$
 with claim as (
 insert into counters values (k,1)
 on conflict (bucket) do update set n=counters.n+1 where counters.n<ceiling returning n
 ) select exists(select from claim);
$$;
revoke execute on function reserve(text,int) from public,anon,authenticated;
grant execute on function reserve(text,int) to service_role;
