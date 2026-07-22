-- Supply Chain Analytics SQL Queries
-- Production-ready queries for data analysis and reporting

-- ============================================================================
-- 1. INVENTORY ANALYSIS
-- ============================================================================

-- Inventory Summary by Product and Warehouse
SELECT 
  i.product_id,
  i.product_name,
  w.name as warehouse_name,
  i.quantity,
  i.reorder_point,
  CASE 
    WHEN i.quantity <= i.reorder_point THEN 'Critical'
    WHEN i.quantity <= i.reorder_point * 1.5 THEN 'Low'
    ELSE 'Optimal'
  END as stock_level,
  w.capacity,
  ROUND((w.utilization_rate::numeric), 2) as utilization_pct
FROM inventory i
JOIN warehouses w ON i.warehouse_id = w.id
ORDER BY i.quantity ASC, w.name;

-- Inventory Turnover by Product
SELECT 
  i.product_id,
  i.product_name,
  COUNT(DISTINCT i.warehouse_id) as warehouse_count,
  SUM(i.quantity) as total_quantity,
  ROUND(AVG(i.quantity::numeric), 2) as avg_quantity_per_warehouse,
  i.last_updated
FROM inventory i
GROUP BY i.product_id, i.product_name, i.last_updated
ORDER BY total_quantity DESC;

-- ============================================================================
-- 2. ORDER & FULFILLMENT ANALYSIS
-- ============================================================================

-- Order Status Distribution with Time Analysis
SELECT 
  status,
  COUNT(*) as order_count,
  ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 2) as percentage,
  MIN(created_at) as first_order,
  MAX(created_at) as last_order,
  ROUND(AVG(EXTRACT(DAY FROM (COALESCE(fulfillment_date, NOW()) - created_at)))::numeric, 2) as avg_fulfillment_days
FROM orders
GROUP BY status
ORDER BY order_count DESC;

-- Order Delivery Performance
SELECT 
  DATE(created_at) as order_date,
  COUNT(*) as total_orders,
  COUNT(CASE WHEN status = 'Delivered' THEN 1 END) as delivered_orders,
  ROUND(100.0 * COUNT(CASE WHEN status = 'Delivered' THEN 1 END) / COUNT(*), 2) as delivery_rate,
  COUNT(CASE WHEN status IN ('In Transit', 'Processing') THEN 1 END) as pending_orders
FROM orders
GROUP BY DATE(created_at)
ORDER BY order_date DESC;

-- ============================================================================
-- 3. SUPPLIER PERFORMANCE ANALYSIS
-- ============================================================================

-- Supplier Performance Scorecard
SELECT 
  supplier_name,
  ROUND(on_time_delivery_rate::numeric, 2) as on_time_rate,
  ROUND(quality_score::numeric, 2) as quality_score,
  avg_lead_time_days,
  CASE 
    WHEN on_time_delivery_rate >= 95 AND quality_score >= 95 THEN 'Excellent'
    WHEN on_time_delivery_rate >= 85 AND quality_score >= 85 THEN 'Good'
    WHEN on_time_delivery_rate >= 75 AND quality_score >= 75 THEN 'Fair'
    ELSE 'Needs Improvement'
  END as performance_rating,
  created_at
FROM suppliers
ORDER BY on_time_delivery_rate DESC, quality_score DESC;

-- ============================================================================
-- 4. SHIPMENT & LOGISTICS ANALYSIS
-- ============================================================================

-- Shipment Status by Carrier
SELECT 
  carrier,
  status,
  COUNT(*) as shipment_count,
  ROUND(SUM(weight_kg::numeric), 2) as total_weight_kg,
  ROUND(AVG(weight_kg::numeric), 2) as avg_weight_kg,
  ROUND(SUM(volume_m3::numeric), 3) as total_volume_m3,
  COUNT(CASE WHEN actual_delivery IS NOT NULL THEN 1 END) as completed_shipments
FROM shipments
GROUP BY carrier, status
ORDER BY carrier, COUNT(*) DESC;

-- Fleet Utilization Analysis
SELECT 
  vehicle_type,
  COUNT(*) as total_vehicles,
  COUNT(CASE WHEN active = 'true' THEN 1 END) as active_vehicles,
  ROUND(100.0 * COUNT(CASE WHEN active = 'true' THEN 1 END) / COUNT(*), 2) as availability_pct,
  SUM(capacity_kg) as total_capacity_kg,
  ROUND(AVG(capacity_kg::numeric), 2) as avg_capacity_kg
FROM fleet
GROUP BY vehicle_type
ORDER BY total_vehicles DESC;

-- Route Efficiency Metrics
SELECT 
  r.route_date,
  r.route_id,
  r.vehicle_id,
  f.vehicle_type,
  r.distance_km,
  r.estimated_duration_hours,
  ROUND((r.distance_km::numeric / NULLIF(r.estimated_duration_hours::numeric, 0)), 2) as km_per_hour,
  ROUND(r.fuel_consumption_liters::numeric, 2) as fuel_liters,
  CASE 
    WHEN r.distance_km > 0 THEN ROUND((r.fuel_consumption_liters::numeric / r.distance_km), 2)
    ELSE 0
  END as fuel_efficiency_L_per_km,
  r.stops_count
FROM routes r
JOIN fleet f ON r.vehicle_id = f.vehicle_id
ORDER BY r.route_date DESC, r.distance_km DESC;

-- ============================================================================
-- 5. COST ANALYSIS
-- ============================================================================

-- Shipping Cost Analysis by Carrier
SELECT 
  carrier,
  COUNT(*) as shipments,
  ROUND(SUM(cost::numeric), 2) as total_cost,
  ROUND(AVG(cost::numeric), 2) as avg_cost,
  ROUND(MIN(cost::numeric), 2) as min_cost,
  ROUND(MAX(cost::numeric), 2) as max_cost,
  ROUND(AVG(distance::numeric), 2) as avg_distance,
  ROUND(SUM(cost::numeric) / NULLIF(SUM(distance::numeric), 0), 4) as cost_per_km
FROM shipping_costs
GROUP BY carrier
ORDER BY total_cost DESC;

-- Cost Trend Analysis
SELECT 
  DATE(created_at) as cost_date,
  COUNT(*) as transaction_count,
  ROUND(SUM(cost::numeric), 2) as daily_cost,
  ROUND(AVG(cost::numeric), 2) as avg_transaction_cost,
  ROUND(AVG(distance::numeric), 2) as avg_distance
FROM shipping_costs
GROUP BY DATE(created_at)
ORDER BY cost_date DESC;

-- ============================================================================
-- 6. DEMAND & FORECAST ANALYSIS
-- ============================================================================

-- Demand Forecast Accuracy
SELECT 
  product_id,
  product_name,
  forecast_date,
  predicted_quantity,
  ROUND(confidence_level::numeric, 2) as confidence_pct,
  CASE 
    WHEN confidence_level >= 90 THEN 'High Confidence'
    WHEN confidence_level >= 80 THEN 'Medium Confidence'
    ELSE 'Low Confidence'
  END as confidence_level
FROM demand_forecast
ORDER BY forecast_date DESC, confidence_level DESC;

-- ============================================================================
-- 7. KPI & PERFORMANCE METRICS
-- ============================================================================

-- Overall KPI Dashboard
SELECT 
  metric_name,
  ROUND(metric_value::numeric, 2) as current_value,
  ROUND(target_value::numeric, 2) as target_value,
  ROUND(((metric_value::numeric - target_value::numeric) / target_value::numeric * 100)::numeric, 2) as variance_pct,
  CASE 
    WHEN metric_value >= target_value THEN 'On Target'
    WHEN metric_value >= (target_value * 0.95) THEN 'Near Target'
    ELSE 'Below Target'
  END as status
FROM kpi_metrics
ORDER BY metric_name;

-- Logistics KPI Summary
SELECT 
  kpi_name,
  carrier_name,
  measurement_date,
  ROUND(kpi_value::numeric, 2) as value,
  ROUND(target_value::numeric, 2) as target,
  unit,
  CASE 
    WHEN target_value IS NOT NULL AND kpi_value >= target_value THEN 'Met'
    WHEN target_value IS NOT NULL AND kpi_value >= (target_value * 0.95) THEN 'Close'
    ELSE 'Missing'
  END as achievement
FROM logistics_kpis
ORDER BY measurement_date DESC, kpi_value DESC;

-- ============================================================================
-- 8. CROSS-FUNCTIONAL ANALYSIS
-- ============================================================================

-- Order to Delivery Pipeline Analysis
SELECT 
  o.order_id,
  o.status as order_status,
  o.created_at as order_date,
  s.carrier,
  s.status as shipment_status,
  s.shipped_date,
  s.estimated_delivery,
  s.actual_delivery,
  ROUND(EXTRACT(DAY FROM (s.actual_delivery - o.created_at))::numeric, 2) as total_days_to_delivery,
  ROUND(s.weight_kg::numeric, 2) as shipment_weight_kg
FROM orders o
LEFT JOIN shipments s ON o.order_id = s.order_id
ORDER BY o.created_at DESC;

-- Warehouse & Inventory Health Check
SELECT 
  w.name as warehouse,
  w.location,
  ROUND(w.utilization_rate::numeric, 2) as utilization_pct,
  COUNT(DISTINCT i.product_id) as unique_products,
  SUM(i.quantity) as total_units,
  COUNT(CASE WHEN i.quantity <= i.reorder_point THEN 1 END) as items_below_reorder,
  ROUND(AVG(i.quantity::numeric), 2) as avg_quantity_per_sku
FROM warehouses w
LEFT JOIN inventory i ON w.id = i.warehouse_id
GROUP BY w.id, w.name, w.location, w.utilization_rate
ORDER BY w.utilization_rate DESC;
