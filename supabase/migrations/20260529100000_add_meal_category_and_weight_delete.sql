alter table public.meals
add column if not exists meal_category text not null default 'other'
check (meal_category in ('breakfast', 'lunch', 'dinner', 'snack', 'other'));

drop policy if exists "weight_logs_delete_own" on public.weight_logs;
create policy "weight_logs_delete_own" on public.weight_logs
for delete using (auth.uid() = user_id);
