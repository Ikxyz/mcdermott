-- Seed data for McDermott Investment Platform

-- Insert investment tiers
INSERT INTO investment_tiers (tier, name, min_investment, max_investment, duration_days, roi_percentage, is_active) VALUES
(1, 'Starter', 5000, 10000, 30, 10, true),
(2, 'Bronze', 10000, 25000, 60, 15, true),
(3, 'Silver', 25000, 50000, 90, 20, true),
(4, 'Gold', 50000, 100000, 120, 25, true),
(5, 'Platinum', 100000, 250000, 180, 30, true),
(6, 'Diamond', 250000, 500000, 270, 35, true),
(7, 'Elite', 500000, 750000, 365, 40, true),
(8, 'Premier', 750000, 1000000, 365, 45, true);

-- Note: To seed users, you'll need to create them through Supabase Auth first
-- Then update their profiles with additional information

-- Sample SQL to update profiles after users are created (run this after creating users in Supabase Auth):
/*
-- Admin user
UPDATE profiles SET
  first_name = 'Admin',
  last_name = 'User',
  phone = '+1234567890',
  address = '123 Admin St, Houston, TX',
  origin = 'USA',
  role = 'admin'
WHERE email = 'admin@mcdermott.com';

-- Sample Investor
UPDATE profiles SET
  first_name = 'John',
  last_name = 'Smith',
  phone = '+1234567891',
  address = '456 Investor Ave, Dallas, TX',
  origin = 'USA',
  role = 'investor',
  total_invested = 50000,
  current_balance = 55000,
  total_roi = 5000
WHERE email = 'john.smith@example.com';

-- Sample Worker
UPDATE profiles SET
  first_name = 'Mike',
  last_name = 'Johnson',
  phone = '+1234567892',
  address = '789 Worker Rd, Austin, TX',
  origin = 'USA',
  role = 'worker',
  username = 'mjohnson',
  contract_info = 'Full-time, Senior Technician'
WHERE email = 'mike.johnson@mcdermott.com';
*/

-- Sample projects (after creating worker profiles)
/*
INSERT INTO projects (name, description, status, start_date, end_date, progress, budget) VALUES
('Offshore Platform A Construction', 'Construction and installation of new offshore drilling platform', 'active', '2024-06-01', '2024-12-31', 75, 2500000),
('Pipeline Installation Phase 2', 'Installation of subsea pipeline connecting Platform A to shore', 'active', '2024-08-15', '2025-02-28', 45, 1800000),
('Equipment Maintenance Q4', 'Quarterly maintenance of drilling equipment and safety systems', 'active', '2024-10-01', '2024-12-15', 90, 500000);
*/

-- Sample investments (after creating investor profiles)
/*
INSERT INTO investments (investor_id, tier_id, amount, start_date, end_date, status, projected_return) VALUES
-- Replace investor_id and tier_id with actual UUIDs from your database
('investor-uuid-here', 'tier-uuid-for-tier-3', 25000, '2024-09-01', '2024-12-01', 'active', 30000),
('investor-uuid-here', 'tier-uuid-for-tier-2', 15000, '2024-10-01', '2024-12-01', 'active', 17250);
*/