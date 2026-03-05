-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create Tasks table
create table public.tasks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  completed boolean default false not null,
  category text,
  due_date timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Shared Lists table
create table public.shared_lists (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references auth.users(id) on delete cascade not null,
  shared_with_email text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(owner_id, shared_with_email)
);

-- Turn on Security
alter table public.tasks enable row level security;
alter table public.shared_lists enable row level security;

-- Setup RLS Policies for tasks
-- Users can view their own tasks or tasks shared with them
create policy "Users can view own tasks or shared tasks"
  on public.tasks for select
  using (
    auth.uid() = user_id 
    or user_id in (
      select owner_id from public.shared_lists 
      where shared_with_email = (select auth.jwt()->>'email')
    )
  );

-- Users can insert their own tasks
create policy "Users can insert own tasks"
  on public.tasks for insert
  with check (auth.uid() = user_id);

-- Users can update their own tasks or tasks shared with them (to complete them)
create policy "Users can update own tasks or shared tasks"
  on public.tasks for update
  using (
    auth.uid() = user_id 
    or user_id in (
      select owner_id from public.shared_lists 
      where shared_with_email = (select auth.jwt()->>'email')
    )
  );

-- Users can delete their own tasks
create policy "Users can delete own tasks"
  on public.tasks for delete
  using (auth.uid() = user_id);

-- Setup RLS Policies for shared_lists
-- Users can view lists they own or are shared with them
create policy "Users can view shares"
  on public.shared_lists for select
  using (
    auth.uid() = owner_id 
    or shared_with_email = (select auth.jwt()->>'email')
  );

-- Users can insert shares for their own list
create policy "Users can share their list"
  on public.shared_lists for insert
  with check (auth.uid() = owner_id);

-- Users can delete their own shares
create policy "Users can delete their shares"
  on public.shared_lists for delete
  using (auth.uid() = owner_id);

-- Enable Replication for Realtime on tasks
alter publication supabase_realtime add table public.tasks;
