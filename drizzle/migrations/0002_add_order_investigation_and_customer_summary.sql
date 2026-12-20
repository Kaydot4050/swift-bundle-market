alter table public.orders add column investigation_note text;
alter table public.orders add column investigated_by uuid;
alter table public.orders add column investigated_at timestamptz;
create index orders_investigated_by_idx on public.orders (investigated_by);

create view public.admin_customer_summary with (security_invoker = on) as
select c.id, c.full_name, c.email, c.status, c.staff_notes, c.created_at, c.updated_at,
  count(o.id)::bigint as order_count,
  coalesce(sum(o.total_pesewas) filter (where o.status in ('paid', 'processing', 'completed')), 0)::bigint as total_spent_pesewas,
  max(o.created_at) as last_order_at
from public.customers c left join public.orders o on o.customer_id = c.id
group by c.id;
grant select on public.admin_customer_summary to authenticated, service_role;
