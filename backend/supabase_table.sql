-- ================================================
-- SQL QUERY UNTUK MEMBUAT TABEL TODOS DI SUPABASE
-- ================================================

-- Tabel untuk menyimpan todo items
create table if not exists todos (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  is_done boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Index untuk optimasi query berdasarkan user_id
create index if not exists idx_todos_user_id on todos(user_id);

-- ================================================
-- ROW LEVEL SECURITY (RLS) POLICIES - OPTIONAL
-- ================================================
-- Uncomment jika ingin menggunakan RLS untuk keamanan tambahan

-- Enable RLS
-- alter table todos enable row level security;

-- Policy: User hanya bisa melihat todo miliknya sendiri
-- create policy "Users can view their own todos"
--   on todos for select
--   using (auth.uid() = user_id);

-- Policy: User hanya bisa insert todo untuk dirinya sendiri
-- create policy "Users can insert their own todos"
--   on todos for insert
--   with check (auth.uid() = user_id);

-- Policy: User hanya bisa update todo miliknya sendiri
-- create policy "Users can update their own todos"
--   on todos for update
--   using (auth.uid() = user_id);

-- Policy: User hanya bisa delete todo miliknya sendiri
-- create policy "Users can delete their own todos"
--   on todos for delete
--   using (auth.uid() = user_id);

-- ================================================
-- FUNCTION UNTUK AUTO UPDATE updated_at
-- ================================================

-- Function untuk otomatis update updated_at
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Trigger untuk auto update updated_at saat ada update
drop trigger if exists update_todos_updated_at on todos;
create trigger update_todos_updated_at
  before update on todos
  for each row
  execute function update_updated_at_column();
