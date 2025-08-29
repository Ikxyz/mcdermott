-- RPC Functions for complex operations

-- Function to increment total_invested for an investor
CREATE OR REPLACE FUNCTION increment_total_invested(investor_id UUID, amount DECIMAL)
RETURNS void AS $$
BEGIN
  UPDATE profiles
  SET 
    total_invested = COALESCE(total_invested, 0) + amount,
    current_balance = COALESCE(current_balance, 0) + amount
  WHERE id = investor_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to decrement balance for withdrawals
CREATE OR REPLACE FUNCTION decrement_balance(investor_id UUID, amount DECIMAL)
RETURNS void AS $$
BEGIN
  UPDATE profiles
  SET current_balance = COALESCE(current_balance, 0) - amount
  WHERE id = investor_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to calculate and update ROI for all active investments
CREATE OR REPLACE FUNCTION update_investment_roi()
RETURNS void AS $$
DECLARE
  inv RECORD;
  roi_amount DECIMAL;
  days_passed INTEGER;
  total_days INTEGER;
  progress_percentage DECIMAL;
BEGIN
  FOR inv IN 
    SELECT i.*, it.roi_percentage
    FROM investments i
    JOIN investment_tiers it ON i.tier_id = it.id
    WHERE i.status = 'active'
  LOOP
    -- Calculate days
    total_days := inv.end_date - inv.start_date;
    days_passed := LEAST(CURRENT_DATE - inv.start_date, total_days);
    
    -- Calculate progress percentage
    progress_percentage := CASE 
      WHEN total_days > 0 THEN days_passed::DECIMAL / total_days::DECIMAL
      ELSE 0
    END;
    
    -- Calculate current ROI
    roi_amount := inv.amount * (inv.roi_percentage / 100) * progress_percentage;
    
    -- Update investment
    UPDATE investments
    SET current_roi = roi_amount
    WHERE id = inv.id;
    
    -- If investment is complete, update status
    IF CURRENT_DATE >= inv.end_date THEN
      UPDATE investments
      SET 
        status = 'completed',
        actual_return = inv.amount + (inv.amount * (inv.roi_percentage / 100))
      WHERE id = inv.id;
      
      -- Update investor balance
      UPDATE profiles
      SET 
        current_balance = COALESCE(current_balance, 0) + (inv.amount * (inv.roi_percentage / 100)),
        total_roi = COALESCE(total_roi, 0) + (inv.amount * (inv.roi_percentage / 100))
      WHERE id = inv.investor_id;
    END IF;
  END LOOP;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get dashboard statistics for admin
CREATE OR REPLACE FUNCTION get_admin_stats()
RETURNS TABLE (
  total_investors BIGINT,
  total_workers BIGINT,
  total_invested DECIMAL,
  total_withdrawals DECIMAL,
  pending_withdrawals BIGINT,
  active_investments BIGINT,
  total_projects BIGINT,
  active_projects BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    (SELECT COUNT(*) FROM profiles WHERE role = 'investor' AND status = 'active'),
    (SELECT COUNT(*) FROM profiles WHERE role = 'worker' AND status = 'active'),
    (SELECT COALESCE(SUM(amount), 0) FROM investments WHERE status IN ('active', 'completed')),
    (SELECT COALESCE(SUM(amount), 0) FROM withdrawal_requests WHERE status = 'completed'),
    (SELECT COUNT(*) FROM withdrawal_requests WHERE status = 'pending'),
    (SELECT COUNT(*) FROM investments WHERE status = 'active'),
    (SELECT COUNT(*) FROM projects),
    (SELECT COUNT(*) FROM projects WHERE status = 'active');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get investor dashboard stats
CREATE OR REPLACE FUNCTION get_investor_stats(investor_id UUID)
RETURNS TABLE (
  total_invested DECIMAL,
  current_balance DECIMAL,
  total_roi DECIMAL,
  active_investments BIGINT,
  pending_withdrawals BIGINT,
  completed_investments BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.total_invested,
    p.current_balance,
    p.total_roi,
    (SELECT COUNT(*) FROM investments WHERE investor_id = get_investor_stats.investor_id AND status = 'active'),
    (SELECT COUNT(*) FROM withdrawal_requests WHERE investor_id = get_investor_stats.investor_id AND status = 'pending'),
    (SELECT COUNT(*) FROM investments WHERE investor_id = get_investor_stats.investor_id AND status = 'completed')
  FROM profiles p
  WHERE p.id = get_investor_stats.investor_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get worker dashboard stats
CREATE OR REPLACE FUNCTION get_worker_stats(worker_id UUID)
RETURNS TABLE (
  total_projects BIGINT,
  active_tasks BIGINT,
  completed_tasks BIGINT,
  total_hours DECIMAL,
  pending_hours DECIMAL,
  approved_hours DECIMAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    (SELECT COUNT(DISTINCT p.id) FROM projects p WHERE worker_id = ANY(p.assigned_workers)),
    (SELECT COUNT(*) FROM tasks WHERE assigned_to = get_worker_stats.worker_id AND status = 'in_progress'),
    (SELECT COUNT(*) FROM tasks WHERE assigned_to = get_worker_stats.worker_id AND status = 'completed'),
    (SELECT COALESCE(SUM(hours_logged), 0) FROM time_entries WHERE worker_id = get_worker_stats.worker_id),
    (SELECT COALESCE(SUM(hours_logged), 0) FROM time_entries WHERE worker_id = get_worker_stats.worker_id AND status = 'pending'),
    (SELECT COALESCE(SUM(hours_logged), 0) FROM time_entries WHERE worker_id = get_worker_stats.worker_id AND status = 'approved');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;