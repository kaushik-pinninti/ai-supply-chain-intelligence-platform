import { pgTable, serial, varchar, integer, decimal, timestamp, text, date, boolean, jsonb } from 'drizzle-orm/pg-core'

export const warehouses = pgTable('warehouses', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  location: varchar('location', { length: 255 }).notNull(),
  capacity: integer('capacity').notNull(),
  utilizationRate: decimal('utilization_rate', { precision: 5, scale: 2 }).notNull().default('0'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const inventory = pgTable('inventory', {
  id: serial('id').primaryKey(),
  warehouseId: integer('warehouse_id').notNull(),
  productId: varchar('product_id', { length: 50 }).notNull(),
  productName: varchar('product_name', { length: 255 }).notNull(),
  quantity: integer('quantity').notNull(),
  reorderPoint: integer('reorder_point').notNull(),
  lastUpdated: timestamp('last_updated').defaultNow(),
})

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  orderId: varchar('order_id', { length: 50 }).notNull().unique(),
  status: varchar('status', { length: 50 }).notNull(),
  itemsCount: integer('items_count').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  fulfillmentDate: timestamp('fulfillment_date'),
})

export const suppliers = pgTable('suppliers', {
  id: serial('id').primaryKey(),
  supplierName: varchar('supplier_name', { length: 255 }).notNull(),
  onTimeDeliveryRate: decimal('on_time_delivery_rate', { precision: 5, scale: 2 }).notNull(),
  qualityScore: decimal('quality_score', { precision: 5, scale: 2 }).notNull(),
  avgLeadTimeDays: integer('avg_lead_time_days').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const demandForecast = pgTable('demand_forecast', {
  id: serial('id').primaryKey(),
  productId: varchar('product_id', { length: 50 }).notNull(),
  productName: varchar('product_name', { length: 255 }).notNull(),
  forecastDate: date('forecast_date').notNull(),
  predictedQuantity: integer('predicted_quantity').notNull(),
  confidenceLevel: decimal('confidence_level', { precision: 5, scale: 2 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const shippingCosts = pgTable('shipping_costs', {
  id: serial('id').primaryKey(),
  shipmentId: varchar('shipment_id', { length: 50 }).notNull(),
  cost: decimal('cost', { precision: 10, scale: 2 }).notNull(),
  distance: integer('distance').notNull(),
  carrier: varchar('carrier', { length: 100 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const kpiMetrics = pgTable('kpi_metrics', {
  id: serial('id').primaryKey(),
  metricName: varchar('metric_name', { length: 100 }).notNull(),
  metricValue: decimal('metric_value', { precision: 10, scale: 2 }).notNull(),
  targetValue: decimal('target_value', { precision: 10, scale: 2 }),
  timestamp: timestamp('timestamp').defaultNow(),
})

export const shipments = pgTable('shipments', {
  id: serial('id').primaryKey(),
  shipmentId: varchar('shipment_id', { length: 50 }).notNull().unique(),
  orderId: varchar('order_id', { length: 50 }).notNull(),
  originWarehouse: integer('origin_warehouse').notNull(),
  destinationWarehouse: integer('destination_warehouse'),
  carrier: varchar('carrier', { length: 100 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(),
  weightKg: decimal('weight_kg', { precision: 10, scale: 2 }).notNull(),
  volumeM3: decimal('volume_m3', { precision: 10, scale: 3 }).notNull(),
  shippedDate: timestamp('shipped_date').defaultNow(),
  estimatedDelivery: timestamp('estimated_delivery'),
  actualDelivery: timestamp('actual_delivery'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const fleet = pgTable('fleet', {
  id: serial('id').primaryKey(),
  vehicleId: varchar('vehicle_id', { length: 50 }).notNull().unique(),
  vehicleType: varchar('vehicle_type', { length: 50 }).notNull(),
  licensePlate: varchar('license_plate', { length: 20 }).notNull(),
  capacityKg: integer('capacity_kg').notNull(),
  capacityM3: decimal('capacity_m3', { precision: 10, scale: 3 }).notNull(),
  fuelType: varchar('fuel_type', { length: 50 }).notNull(),
  acquisitionDate: date('acquisition_date').notNull(),
  maintenanceDueDate: date('maintenance_due_date'),
  active: text('active').default('true'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const routes = pgTable('routes', {
  id: serial('id').primaryKey(),
  routeId: varchar('route_id', { length: 50 }).notNull().unique(),
  vehicleId: varchar('vehicle_id', { length: 50 }).notNull(),
  startWarehouse: integer('start_warehouse').notNull(),
  endWarehouse: integer('end_warehouse').notNull(),
  distanceKm: integer('distance_km').notNull(),
  estimatedDurationHours: decimal('estimated_duration_hours', { precision: 5, scale: 2 }).notNull(),
  fuelConsumptionLiters: decimal('fuel_consumption_liters', { precision: 8, scale: 2 }),
  routeDate: date('route_date').notNull(),
  stopsCount: integer('stops_count').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const logisticsKpis = pgTable('logistics_kpis', {
  id: serial('id').primaryKey(),
  kpiName: varchar('kpi_name', { length: 100 }).notNull(),
  kpiValue: decimal('kpi_value', { precision: 10, scale: 2 }).notNull(),
  targetValue: decimal('target_value', { precision: 10, scale: 2 }),
  unit: varchar('unit', { length: 50 }),
  carrierName: varchar('carrier_name', { length: 100 }),
  measurementDate: date('measurement_date').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

// RBAC Tables
export const roles = pgTable('roles', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  description: text('description'),
  permissions: jsonb('permissions').notNull().default({}),
  createdAt: timestamp('created_at').defaultNow(),
})

export const userRoles = pgTable('user_roles', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 255 }).notNull(),
  roleId: integer('role_id').notNull(),
  assignedAt: timestamp('assigned_at').defaultNow(),
})

// Products & Inventory
export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  productId: varchar('product_id', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  sku: varchar('sku', { length: 100 }).notNull().unique(),
  category: varchar('category', { length: 100 }).notNull(),
  description: text('description'),
  unitPrice: decimal('unit_price', { precision: 12, scale: 2 }).notNull(),
  weight: decimal('weight', { length: 10, scale: 3 }),
  dimensions: jsonb('dimensions'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export const inventoryTransactions = pgTable('inventory_transactions', {
  id: serial('id').primaryKey(),
  warehouseId: integer('warehouse_id').notNull(),
  productId: varchar('product_id', { length: 50 }).notNull(),
  transactionType: varchar('transaction_type', { length: 50 }).notNull(), // IN, OUT, ADJUSTMENT
  quantity: integer('quantity').notNull(),
  referenceId: varchar('reference_id', { length: 100 }), // Order/Shipment ID
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
})

// Extended Orders
export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: varchar('order_id', { length: 50 }).notNull(),
  productId: varchar('product_id', { length: 50 }).notNull(),
  quantity: integer('quantity').notNull(),
  unitPrice: decimal('unit_price', { precision: 12, scale: 2 }).notNull(),
  lineTotal: decimal('line_total', { precision: 14, scale: 2 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

// Recommendations & Insights
export const recommendations = pgTable('recommendations', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 255 }).notNull(),
  type: varchar('type', { length: 100 }).notNull(), // REORDER, OPTIMIZE, CONSOLIDATE, SPLIT, REROUTE, NEGOTIATE
  priority: varchar('priority', { length: 20 }).notNull(), // HIGH, MEDIUM, LOW
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  relatedEntity: varchar('related_entity', { length: 50 }), // Product/Order/Shipment ID
  estimatedSavings: decimal('estimated_savings', { precision: 12, scale: 2 }),
  confidence: decimal('confidence', { precision: 5, scale: 2 }),
  status: varchar('status', { length: 50 }).notNull().default('PENDING'), // PENDING, ACCEPTED, REJECTED, IMPLEMENTED
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

// Anomalies & Alerts
export const anomalies = pgTable('anomalies', {
  id: serial('id').primaryKey(),
  type: varchar('type', { length: 100 }).notNull(), // INVENTORY, DELIVERY, COST, QUALITY
  severity: varchar('severity', { length: 20 }).notNull(), // CRITICAL, HIGH, MEDIUM, LOW
  description: text('description').notNull(),
  affectedEntity: varchar('affected_entity', { length: 50 }),
  detectedAt: timestamp('detected_at').defaultNow(),
  status: varchar('status', { length: 50 }).notNull().default('OPEN'), // OPEN, INVESTIGATING, RESOLVED
  createdAt: timestamp('created_at').defaultNow(),
})

// Reports
export const reports = pgTable('reports', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  type: varchar('type', { length: 100 }).notNull(), // WEEKLY, MONTHLY, QUARTERLY, CUSTOM
  content: jsonb('content').notNull(),
  format: varchar('format', { length: 20 }).notNull().default('JSON'), // JSON, PDF, EXCEL
  filePath: varchar('file_path', { length: 500 }),
  createdAt: timestamp('created_at').defaultNow(),
})

// Forecast Models
export const forecastModels = pgTable('forecast_models', {
  id: serial('id').primaryKey(),
  productId: varchar('product_id', { length: 50 }).notNull(),
  modelType: varchar('model_type', { length: 100 }).notNull(), // ARIMA, PROPHET, LINEAR, NEURAL_NET
  accuracy: decimal('accuracy', { precision: 5, scale: 4 }),
  rmse: decimal('rmse', { precision: 12, scale: 2 }),
  lastTrained: timestamp('last_trained'),
  nextForecastDate: date('next_forecast_date'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
})

// Chat History (for AI Copilot)
export const chatHistory = pgTable('chat_history', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 255 }).notNull(),
  sessionId: varchar('session_id', { length: 100 }).notNull(),
  message: text('message').notNull(),
  response: text('response'),
  agent: varchar('agent', { length: 100 }), // inventory, logistics, warehouse, supplier, analytics, report
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow(),
})

// ML Model Metrics
export const mlMetrics = pgTable('ml_metrics', {
  id: serial('id').primaryKey(),
  modelName: varchar('model_name', { length: 100 }).notNull(),
  metricType: varchar('metric_type', { length: 100 }).notNull(),
  metricValue: decimal('metric_value', { precision: 12, scale: 4 }).notNull(),
  datasetSize: integer('dataset_size'),
  trainDate: timestamp('train_date'),
  createdAt: timestamp('created_at').defaultNow(),
})
