-- Pictures in answers: run this once in Supabase → SQL Editor, after schema.sql.
-- Makes a public "answer-images" bucket. Anyone can view the pictures; signed-in
-- people can upload into their own folder (named by their user id), up to 5 MB each,
-- and delete their own pictures.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('answer-images', 'answer-images', true, 5242880,
        array['image/png', 'image/jpeg', 'image/gif', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "answer images: upload to own folder" on storage.objects;
create policy "answer images: upload to own folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'answer-images' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "answer images: delete own" on storage.objects;
create policy "answer images: delete own" on storage.objects
  for delete to authenticated
  using (bucket_id = 'answer-images' and (storage.foldername(name))[1] = auth.uid()::text);
