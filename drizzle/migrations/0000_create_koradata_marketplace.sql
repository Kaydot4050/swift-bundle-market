create type public.app_role as enum ('admin', 'staff');
create type public.order_status as enum ('awaiting_payment', 'payment_failed', 'paid', 'processing', 'completed', 'failed', 'cancelled');
create type public.payment_status as enum ('pending', 'success', 'failed');
create type public.fulfilment_status as enum ('queued', 'processing', 'completed', 'failed');
create type public.customer_status as enum ('active', 'restricted');
create type public.support_status as enum ('new', 'open', 'resolved');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create index user_roles_user_id_idx on public.user_roles (user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.is_staff(_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role in ('admin', 'staff'))
$$;
revoke execute on function public.is_staff(uuid) from public, anon;
grant execute on function public.is_staff(uuid) to authenticated, service_role;

create policy "Users can read their own roles" on public.user_roles for select to authenticated
using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

create table public.networks (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  short_name text not null,
  brand_color text not null check (brand_color ~ '^#[0-9A-Fa-f]{6}$'),
  description text not null,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.networks to anon, authenticated;
grant insert, update, delete on public.networks to authenticated;
grant all on public.networks to service_role;
alter table public.networks enable row level security;
create index networks_active_sort_idx on public.networks (active, sort_order);
create policy "Public reads enabled networks" on public.networks for select to anon using (active = true);
create policy "Staff read networks" on public.networks for select to authenticated
using (active = true or (select public.is_staff((select auth.uid()))));
create policy "Admins insert networks" on public.networks for insert to authenticated
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update networks" on public.networks for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete networks" on public.networks for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

create table public.bundles (
  id uuid primary key default gen_random_uuid(),
  network_id uuid not null references public.networks(id) on delete restrict,
  name text not null,
  data_amount_mb integer not null check (data_amount_mb > 0),
  validity text not null,
  description text not null,
  price_pesewas integer not null check (price_pesewas > 0),
  cost_pesewas integer not null default 0 check (cost_pesewas >= 0),
  active boolean not null default true,
  featured boolean not null default false,
  instant_processing boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.bundles to anon, authenticated;
grant insert, update, delete on public.bundles to authenticated;
grant all on public.bundles to service_role;
alter table public.bundles enable row level security;
create index bundles_network_id_idx on public.bundles (network_id);
create index bundles_catalogue_idx on public.bundles (active, network_id, price_pesewas, data_amount_mb);
create policy "Public reads enabled bundles" on public.bundles for select to anon
using (active = true and exists (select 1 from public.networks n where n.id = network_id and n.active = true));
create policy "Staff read bundles" on public.bundles for select to authenticated
using (active = true or (select public.is_staff((select auth.uid()))));
create policy "Staff insert bundles" on public.bundles for insert to authenticated
with check ((select public.is_staff((select auth.uid()))));
create policy "Staff update bundles" on public.bundles for update to authenticated
using ((select public.is_staff((select auth.uid()))))
with check ((select public.is_staff((select auth.uid()))));
create policy "Admins delete bundles" on public.bundles for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique check (email = lower(email)),
  status public.customer_status not null default 'active',
  staff_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, update on public.customers to authenticated;
grant all on public.customers to service_role;
alter table public.customers enable row level security;
create index customers_created_at_idx on public.customers (created_at desc);
create policy "Staff read customers" on public.customers for select to authenticated
using ((select public.is_staff((select auth.uid()))));
create policy "Admins update customers" on public.customers for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (reference ~ '^KD-[A-Z0-9-]+$'),
  idempotency_key uuid not null unique,
  customer_id uuid not null references public.customers(id) on delete restrict,
  network_id uuid not null references public.networks(id) on delete restrict,
  bundle_id uuid not null references public.bundles(id) on delete restrict,
  recipient_phone text not null check (recipient_phone ~ '^\+233[0-9]{9}$'),
  network_name text not null,
  bundle_name text not null,
  data_amount_mb integer not null,
  validity text not null,
  total_pesewas integer not null check (total_pesewas > 0),
  cost_pesewas integer not null default 0,
  currency text not null default 'GHS' check (currency = 'GHS'),
  status public.order_status not null default 'awaiting_payment',
  payment_provider text,
  payment_reference text unique,
  payment_access_code text,
  payment_authorization_url text,
  paid_at timestamptz,
  completed_at timestamptz,
  failure_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.orders to authenticated;
grant all on public.orders to service_role;
alter table public.orders enable row level security;
create index orders_customer_id_created_idx on public.orders (customer_id, created_at desc);
create index orders_recipient_phone_idx on public.orders (recipient_phone);
create index orders_status_created_idx on public.orders (status, created_at desc);
create index orders_created_at_idx on public.orders (created_at desc);
create policy "Staff read orders" on public.orders for select to authenticated
using ((select public.is_staff((select auth.uid()))));

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  provider text not null,
  provider_reference text not null,
  provider_transaction_id text,
  amount_pesewas integer not null,
  currency text not null,
  status public.payment_status not null default 'pending',
  verified_at timestamptz,
  webhook_received_at timestamptz,
  provider_payload jsonb,
  failure_reason text,
  created_at timestamptz not null default now(),
  unique (provider, provider_reference)
);
grant select on public.payments to authenticated;
grant all on public.payments to service_role;
alter table public.payments enable row level security;
create index payments_order_id_idx on public.payments (order_id);
create index payments_status_created_idx on public.payments (status, created_at desc);
create policy "Staff read payments" on public.payments for select to authenticated
using ((select public.is_staff((select auth.uid()))));

create table public.fulfilment_jobs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete restrict,
  status public.fulfilment_status not null default 'queued',
  idempotency_key text not null unique,
  attempt_count integer not null default 0,
  max_attempts integer not null default 3,
  supplier_reference text,
  last_error text,
  next_retry_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.fulfilment_jobs to authenticated;
grant all on public.fulfilment_jobs to service_role;
alter table public.fulfilment_jobs enable row level security;
create index fulfilment_jobs_status_idx on public.fulfilment_jobs (status, updated_at desc);
create policy "Staff read fulfilment jobs" on public.fulfilment_jobs for select to authenticated
using ((select public.is_staff((select auth.uid()))));

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete restrict,
  related_reference text,
  channel text not null check (channel in ('sms', 'email', 'whatsapp', 'owner_email')),
  event_type text not null,
  destination text,
  status text not null check (status in ('queued', 'sent', 'skipped', 'failed')),
  provider_message_id text,
  error_message text,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);
grant select on public.notifications to authenticated;
grant all on public.notifications to service_role;
alter table public.notifications enable row level security;
create index notifications_order_id_idx on public.notifications (order_id);
create index notifications_status_created_idx on public.notifications (status, created_at desc);
create policy "Staff read notifications" on public.notifications for select to authenticated
using ((select public.is_staff((select auth.uid()))));

create table public.support_submissions (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (reference ~ '^KS-[A-Z0-9-]+$'),
  order_id uuid references public.orders(id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status public.support_status not null default 'new',
  bot_trap boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, update on public.support_submissions to authenticated;
grant all on public.support_submissions to service_role;
alter table public.support_submissions enable row level security;
create index support_submissions_order_id_idx on public.support_submissions (order_id);
create index support_submissions_status_created_idx on public.support_submissions (status, created_at desc);
create policy "Staff read support submissions" on public.support_submissions for select to authenticated
using ((select public.is_staff((select auth.uid()))));
create policy "Staff update support submissions" on public.support_submissions for update to authenticated
using ((select public.is_staff((select auth.uid()))))
with check ((select public.is_staff((select auth.uid()))));

create table public.site_settings (
  id integer primary key default 1 check (id = 1),
  business_name text not null default 'KoraData',
  tagline text not null default 'Data, delivered with confidence.',
  support_email text,
  support_phone text,
  whatsapp_number text,
  announcement text,
  updated_at timestamptz not null default now()
);
grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "Anyone reads site settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Admins update site settings" on public.site_settings for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.integration_settings (
  id integer primary key default 1 check (id = 1),
  payment_provider text not null default 'disabled',
  payment_enabled boolean not null default false,
  payment_mode text not null default 'test' check (payment_mode in ('test', 'live')),
  supplier_enabled boolean not null default false,
  supplier_base_url text,
  supplier_timeout_ms integer not null default 15000 check (supplier_timeout_ms between 3000 and 30000),
  updated_by uuid,
  updated_at timestamptz not null default now()
);
grant select, update on public.integration_settings to authenticated;
grant all on public.integration_settings to service_role;
alter table public.integration_settings enable row level security;
create policy "Admins read integration settings" on public.integration_settings for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update integration settings" on public.integration_settings for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid,
  actor_email text,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
grant select on public.audit_logs to authenticated;
grant all on public.audit_logs to service_role;
alter table public.audit_logs enable row level security;
create index audit_logs_actor_created_idx on public.audit_logs (actor_user_id, created_at desc);
create index audit_logs_entity_idx on public.audit_logs (entity_type, entity_id, created_at desc);
create policy "Admins read audit logs" on public.audit_logs for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

create table public.rate_limit_windows (
  key text primary key,
  attempt_count integer not null default 1,
  window_started_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.rate_limit_windows to service_role;
alter table public.rate_limit_windows enable row level security;

create or replace function public.consume_rate_limit(p_key text, p_limit integer, p_window_seconds integer)
returns boolean language plpgsql security definer set search_path = public as $$
declare v_count integer; v_started timestamptz;
begin
  if p_limit < 1 or p_window_seconds < 10 then return false; end if;
  select attempt_count, window_started_at into v_count, v_started from public.rate_limit_windows where key = p_key for update;
  if not found then
    insert into public.rate_limit_windows (key) values (p_key);
    return true;
  end if;
  if v_started <= now() - make_interval(secs => p_window_seconds) then
    update public.rate_limit_windows set attempt_count = 1, window_started_at = now(), updated_at = now() where key = p_key;
    return true;
  end if;
  if v_count >= p_limit then return false; end if;
  update public.rate_limit_windows set attempt_count = attempt_count + 1, updated_at = now() where key = p_key;
  return true;
end;
$$;
revoke execute on function public.consume_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_rate_limit(text, integer, integer) to service_role;

create or replace function public.confirm_order_payment(
  p_order_id uuid, p_provider text, p_provider_reference text, p_provider_transaction_id text,
  p_amount_pesewas integer, p_currency text, p_payload jsonb
) returns boolean language plpgsql security definer set search_path = public as $$
declare v_order public.orders%rowtype;
begin
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then return false; end if;
  if v_order.status in ('paid', 'processing', 'completed') then return true; end if;
  if v_order.status <> 'awaiting_payment' or v_order.payment_reference <> p_provider_reference
     or v_order.total_pesewas <> p_amount_pesewas or v_order.currency <> p_currency then
    return false;
  end if;
  insert into public.payments (order_id, provider, provider_reference, provider_transaction_id, amount_pesewas, currency, status, verified_at, provider_payload)
  values (p_order_id, p_provider, p_provider_reference, p_provider_transaction_id, p_amount_pesewas, p_currency, 'success', now(), p_payload)
  on conflict (provider, provider_reference) do update set status = 'success', verified_at = now(), provider_transaction_id = excluded.provider_transaction_id, provider_payload = excluded.provider_payload, failure_reason = null;
  update public.orders set status = 'processing', paid_at = coalesce(paid_at, now()), updated_at = now(), failure_reason = null where id = p_order_id;
  insert into public.fulfilment_jobs (order_id, idempotency_key) values (p_order_id, 'fulfil-' || p_order_id::text) on conflict (order_id) do nothing;
  insert into public.audit_logs (action, entity_type, entity_id, metadata) values ('payment.verified', 'order', p_order_id::text, jsonb_build_object('provider', p_provider, 'reference', p_provider_reference));
  return true;
end;
$$;
revoke execute on function public.confirm_order_payment(uuid, text, text, text, integer, text, jsonb) from public, anon, authenticated;
grant execute on function public.confirm_order_payment(uuid, text, text, text, integer, text, jsonb) to service_role;

create or replace function public.record_fulfilment_result(
  p_order_id uuid, p_success boolean, p_supplier_reference text, p_error text
) returns boolean language plpgsql security definer set search_path = public as $$
declare v_status public.order_status;
begin
  select status into v_status from public.orders where id = p_order_id for update;
  if not found or v_status not in ('paid', 'processing') then return false; end if;
  if p_success then
    update public.orders set status = 'completed', completed_at = now(), updated_at = now(), failure_reason = null where id = p_order_id;
    update public.fulfilment_jobs set status = 'completed', supplier_reference = p_supplier_reference, last_error = null, updated_at = now() where order_id = p_order_id;
    insert into public.audit_logs (action, entity_type, entity_id, metadata) values ('fulfilment.completed', 'order', p_order_id::text, jsonb_build_object('supplier_reference', p_supplier_reference));
  else
    update public.orders set status = 'failed', updated_at = now(), failure_reason = left(coalesce(p_error, 'Supplier fulfilment failed'), 500) where id = p_order_id;
    update public.fulfilment_jobs set status = 'failed', last_error = left(coalesce(p_error, 'Supplier fulfilment failed'), 500), updated_at = now() where order_id = p_order_id;
    insert into public.audit_logs (action, entity_type, entity_id, metadata) values ('fulfilment.failed', 'order', p_order_id::text, jsonb_build_object('error', left(coalesce(p_error, 'Supplier fulfilment failed'), 500)));
  end if;
  return true;
end;
$$;
revoke execute on function public.record_fulfilment_result(uuid, boolean, text, text) from public, anon, authenticated;
grant execute on function public.record_fulfilment_result(uuid, boolean, text, text) to service_role;

create or replace function public.admin_order_metrics()
returns table (total_orders bigint, successful_orders bigint, pending_orders bigint, failed_orders bigint, total_revenue_pesewas bigint, estimated_profit_pesewas bigint, total_customers bigint)
language sql security invoker set search_path = public as $$
  select count(*)::bigint,
    count(*) filter (where o.status = 'completed')::bigint,
    count(*) filter (where o.status in ('awaiting_payment', 'paid', 'processing'))::bigint,
    count(*) filter (where o.status in ('failed', 'payment_failed'))::bigint,
    coalesce(sum(o.total_pesewas) filter (where o.status in ('paid', 'processing', 'completed')), 0)::bigint,
    coalesce(sum(o.total_pesewas - o.cost_pesewas) filter (where o.status in ('paid', 'processing', 'completed')), 0)::bigint,
    (select count(*)::bigint from public.customers)
  from public.orders o;
$$;
revoke execute on function public.admin_order_metrics() from public, anon;
grant execute on function public.admin_order_metrics() to authenticated, service_role;

create or replace function public.admin_daily_sales(day_count integer)
returns table (sales_day date, revenue_pesewas bigint, order_count bigint)
language sql security invoker set search_path = public as $$
  with bounds as (select greatest(1, least(day_count, 90)) as days),
  days as (select generate_series(current_date - ((select days from bounds) - 1), current_date, interval '1 day')::date as day)
  select d.day, coalesce(sum(o.total_pesewas), 0)::bigint, count(o.id)::bigint
  from days d left join public.orders o on o.created_at::date = d.day and o.status in ('paid', 'processing', 'completed')
  group by d.day order by d.day;
$$;
revoke execute on function public.admin_daily_sales(integer) from public, anon;
grant execute on function public.admin_daily_sales(integer) to authenticated, service_role;

insert into public.networks (id, slug, name, short_name, brand_color, description, sort_order) values
('10000000-0000-0000-0000-000000000001', 'mtn', 'MTN Ghana', 'MTN', '#FFCB05', 'Flexible everyday and high-volume data for MTN numbers.', 1),
('10000000-0000-0000-0000-000000000002', 'telecel', 'Telecel Ghana', 'Telecel', '#E60000', 'Straightforward data top-ups for Telecel numbers.', 2),
('10000000-0000-0000-0000-000000000003', 'airteltigo', 'AirtelTigo Ghana', 'AirtelTigo', '#1557A0', 'Reliable data options for AirtelTigo numbers.', 3);

insert into public.bundles (network_id, name, data_amount_mb, validity, description, price_pesewas, cost_pesewas, featured, sort_order) values
('10000000-0000-0000-0000-000000000001', '1 GB Starter', 1024, 'No expiry', 'For messaging, maps, and light everyday browsing.', 650, 500, false, 1),
('10000000-0000-0000-0000-000000000001', '2 GB Everyday', 2048, 'No expiry', 'A practical top-up for social media and browsing.', 1100, 900, false, 2),
('10000000-0000-0000-0000-000000000001', '5 GB Plus', 5120, 'No expiry', 'More room for streaming, downloads, and hotspot use.', 2400, 2050, true, 3),
('10000000-0000-0000-0000-000000000001', '10 GB Pro', 10240, 'No expiry', 'For remote work, entertainment, and heavier use.', 4500, 3950, true, 4),
('10000000-0000-0000-0000-000000000001', '20 GB Max', 20480, 'No expiry', 'A larger allowance for connected homes and teams.', 8500, 7600, false, 5),
('10000000-0000-0000-0000-000000000002', '1 GB Starter', 1024, 'No expiry', 'Quick data for everyday essentials.', 600, 460, false, 1),
('10000000-0000-0000-0000-000000000002', '2 GB Everyday', 2048, 'No expiry', 'Stay social and browse with confidence.', 1050, 850, false, 2),
('10000000-0000-0000-0000-000000000002', '5 GB Plus', 5120, 'No expiry', 'Extra data for video, music, and sharing.', 2250, 1900, true, 3),
('10000000-0000-0000-0000-000000000002', '10 GB Pro', 10240, 'No expiry', 'A generous top-up for work and entertainment.', 4200, 3700, true, 4),
('10000000-0000-0000-0000-000000000002', '20 GB Max', 20480, 'No expiry', 'High-volume data for heavier connected use.', 8000, 7200, false, 5),
('10000000-0000-0000-0000-000000000003', '1 GB Starter', 1024, 'No expiry', 'A simple boost for daily online essentials.', 550, 420, false, 1),
('10000000-0000-0000-0000-000000000003', '2 GB Everyday', 2048, 'No expiry', 'For chats, social media, and daily browsing.', 1000, 800, false, 2),
('10000000-0000-0000-0000-000000000003', '5 GB Plus', 5120, 'No expiry', 'More freedom for streaming and downloads.', 2150, 1800, true, 3),
('10000000-0000-0000-0000-000000000003', '10 GB Pro', 10240, 'No expiry', 'Roomy data for work, study, and entertainment.', 4000, 3500, true, 4),
('10000000-0000-0000-0000-000000000003', '20 GB Max', 20480, 'No expiry', 'High-capacity data for extended use.', 7600, 6800, false, 5);

insert into public.site_settings (business_name, tagline, announcement) values ('KoraData', 'Data, delivered with confidence.', 'Transparent pricing. Secure checkout. No customer account needed.');
insert into public.integration_settings (payment_provider, payment_enabled, supplier_enabled) values ('disabled', false, false);
