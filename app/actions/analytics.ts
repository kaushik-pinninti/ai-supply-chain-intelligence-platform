'use server'

import { db } from '@/lib/db'
import { warehouses, inventory, orders, suppliers, demandForecast, shippingCosts, kpiMetrics, shipments, fleet, routes, logisticsKpis } from '@/lib/db/schema'
import { sql } from 'drizzle-orm'

export async function getInventorySummary() {
  const result = await db
    .select({
      warehouseId: inventory.warehouseId,
      productName: inventory.productName,
      quantity: inventory.quantity,
      warehouseName: warehouses.name,
    })
    .from(inventory)
    .innerJoin(warehouses, sql`${inventory.warehouseId} = ${warehouses.id}`)
    .limit(20)

  return result
}

export async function getOrderStatus() {
  const result = await db
    .select({
      status: orders.status,
      count: sql<number>`count(*) as count`,
    })
    .from(orders)
    .groupBy(orders.status)

  return result
}

export async function getWarehouseUtilization() {
  const result = await db
    .select({
      name: warehouses.name,
      capacity: warehouses.capacity,
      utilizationRate: warehouses.utilizationRate,
      location: warehouses.location,
    })
    .from(warehouses)

  return result
}

export async function getSupplierPerformance() {
  const result = await db
    .select({
      supplierName: suppliers.supplierName,
      onTimeDeliveryRate: suppliers.onTimeDeliveryRate,
      qualityScore: suppliers.qualityScore,
      avgLeadTimeDays: suppliers.avgLeadTimeDays,
    })
    .from(suppliers)

  return result
}

export async function getDemandForecast() {
  const result = await db
    .select({
      productName: demandForecast.productName,
      forecastDate: demandForecast.forecastDate,
      predictedQuantity: demandForecast.predictedQuantity,
      confidenceLevel: demandForecast.confidenceLevel,
    })
    .from(demandForecast)
    .orderBy(demandForecast.forecastDate)

  return result
}

export async function getShippingCosts() {
  const result = await db
    .select({
      carrier: shippingCosts.carrier,
      cost: shippingCosts.cost,
      distance: shippingCosts.distance,
      createdAt: shippingCosts.createdAt,
    })
    .from(shippingCosts)
    .orderBy(shippingCosts.createdAt)

  return result
}

export async function getKPIMetrics() {
  const result = await db
    .select({
      metricName: kpiMetrics.metricName,
      metricValue: kpiMetrics.metricValue,
      targetValue: kpiMetrics.targetValue,
    })
    .from(kpiMetrics)

  return result
}

export async function getCostAnalytics() {
  const result = await db
    .select({
      carrier: shippingCosts.carrier,
      totalCost: sql<number>`sum(${shippingCosts.cost}::float) as total_cost`,
      avgDistance: sql<number>`avg(${shippingCosts.distance}::float) as avg_distance`,
      count: sql<number>`count(*) as count`,
    })
    .from(shippingCosts)
    .groupBy(shippingCosts.carrier)

  return result
}

export async function getShipmentStatus() {
  const result = await db
    .select({
      status: shipments.status,
      count: sql<number>`count(*) as count`,
      totalWeight: sql<number>`sum(${shipments.weightKg}::float) as total_weight`,
      carrier: shipments.carrier,
    })
    .from(shipments)
    .groupBy(shipments.status, shipments.carrier)

  return result
}

export async function getFleetMetrics() {
  const result = await db
    .select({
      vehicleType: fleet.vehicleType,
      totalCapacityKg: sql<number>`sum(${fleet.capacityKg}::int) as total_capacity`,
      activeVehicles: sql<number>`count(case when ${fleet.active} = 'true' then 1 end) as active`,
      totalVehicles: sql<number>`count(*) as total`,
    })
    .from(fleet)
    .groupBy(fleet.vehicleType)

  return result
}

export async function getRouteEfficiency() {
  const result = await db
    .select({
      routeId: routes.routeId,
      distanceKm: routes.distanceKm,
      fuelConsumption: routes.fuelConsumptionLiters,
      stopsCount: routes.stopsCount,
      vehicleType: fleet.vehicleType,
    })
    .from(routes)
    .innerJoin(fleet, sql`${routes.vehicleId} = ${fleet.vehicleId}`)
    .limit(15)

  return result
}

export async function getLogisticsKpis() {
  const result = await db
    .select({
      kpiName: logisticsKpis.kpiName,
      kpiValue: logisticsKpis.kpiValue,
      targetValue: logisticsKpis.targetValue,
      unit: logisticsKpis.unit,
      carrierName: logisticsKpis.carrierName,
    })
    .from(logisticsKpis)

  return result
}
