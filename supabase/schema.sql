-- Answers and comments for the prelim site.
-- Paste all of this into Supabase > SQL Editor and press Run, once.

-- Who can remove anything (the site owner). 134399070 is the GitHub account AnoraaaBiu.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.identities i
    where i.user_id = auth.uid() and i.provider = 'github' and i.provider_id = '134399070'
  );
$$;

-- The GitHub handle of whoever is signed in, read from GitHub's own data (users can't change it).
create or replace function public.github_login() returns text
language sql stable security definer set search_path = '' as $$
  select i.identity_data ->> 'user_name' from auth.identities i
  where i.user_id = auth.uid() and i.provider = 'github' limit 1;
$$;

create table public.answers (
  id uuid primary key default gen_random_uuid(),
  page text not null check (char_length(page) <= 200),          -- e.g. past-exams/2014/macro.md
  question text not null check (char_length(question) <= 200),  -- heading id on that page
  name text not null check (char_length(name) between 1 and 60), -- shown on the button
  body text not null check (char_length(body) between 1 and 50000),
  author uuid not null default auth.uid() references auth.users on delete cascade,
  login text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.answers (page);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  page text not null check (char_length(page) <= 200),
  answer text not null check (char_length(answer) <= 300),  -- answer id, or "md:..." for answers written in the page source
  body text not null check (char_length(body) between 1 and 10000),
  author uuid not null default auth.uid() references auth.users on delete cascade,
  login text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.comments (page);

-- Stamp author, handle and times on the server, whatever the browser sends.
create or replace function public.stamp() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.author := auth.uid();
    new.created_at := now();
  else
    new.author := old.author;
    new.created_at := old.created_at;
  end if;
  new.login := public.github_login();
  if tg_op = 'UPDATE' then new.login := old.login; end if;
  new.updated_at := now();
  return new;
end;
$$;
create trigger answers_stamp before insert or update on public.answers for each row execute function public.stamp();
create trigger comments_stamp before insert or update on public.comments for each row execute function public.stamp();

-- Removing an answer removes the comments on it.
create or replace function public.drop_answer_comments() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.comments where answer = old.id::text;
  return old;
end;
$$;
create trigger answers_drop_comments after delete on public.answers for each row execute function public.drop_answer_comments();

alter table public.answers enable row level security;
alter table public.comments enable row level security;

-- Everyone can read; anyone signed in can write; you can change or remove only your own (the owner can remove any).
create policy "read answers" on public.answers for select using (true);
create policy "add answers" on public.answers for insert to authenticated with check (author = auth.uid());
create policy "edit own answers" on public.answers for update to authenticated using (author = auth.uid()) with check (author = auth.uid());
create policy "remove answers" on public.answers for delete to authenticated using (author = auth.uid() or public.is_admin());

create policy "read comments" on public.comments for select using (true);
create policy "add comments" on public.comments for insert to authenticated with check (author = auth.uid());
create policy "edit own comments" on public.comments for update to authenticated using (author = auth.uid()) with check (author = auth.uid());
create policy "remove comments" on public.comments for delete to authenticated using (author = auth.uid() or public.is_admin());

grant select on public.answers, public.comments to anon, authenticated;
grant insert, update, delete on public.answers, public.comments to authenticated;
