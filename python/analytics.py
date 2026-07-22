"""
Supply Chain Analytics Suite
Python scripts for data analysis, forecasting, and optimization
"""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, List, Tuple
import json


class SupplyChainAnalytics:
    """Main analytics class for supply chain operations"""
    
    def __init__(self):
        self.inventory_data = None
        self.shipment_data = None
        self.supplier_data = None
        self.forecast_data = None
        
    def load_sample_data(self):
        """Load and prepare sample supply chain data"""
        # Sample inventory
        self.inventory_data = pd.DataFrame({
            'product_id': ['PROD-001', 'PROD-002', 'PROD-003', 'PROD-004', 'PROD-005'],
            'product_name': ['Widget A', 'Widget B', 'Gadget X', 'Device Pro', 'Smart Unit'],
            'warehouse': ['NY', 'NY', 'Chicago', 'LA', 'Atlanta'],
            'quantity': [1250, 890, 2100, 450, 1200],
            'reorder_point': [500, 400, 800, 200, 600],
            'unit_cost': [45.50, 62.00, 85.25, 150.00, 98.75]
        })
        
        # Sample shipments
        self.shipment_data = pd.DataFrame({
            'shipment_id': [f'SHIP-800{i}' for i in range(1, 9)],
            'status': ['Delivered', 'In Transit', 'Processing', 'Delivered', 
                      'On Hold', 'Delivered', 'In Transit', 'In Transit'],
            'weight_kg': [850.5, 1200, 450, 2100, 650, 3500, 1800, 2400],
            'distance_km': [500, 680, 320, 280, 520, 150, 890, 450],
            'cost_usd': [250, 180.50, 420.75, 95.25, 310, 145.50, 520, 200],
            'carrier': ['FedEx', 'UPS', 'DHL', 'Local', 'FedEx', 'UPS', 'DHL', 'FedEx']
        })


class InventoryOptimization:
    """Inventory analysis and optimization"""
    
    @staticmethod
    def calculate_eoq(annual_demand: float, ordering_cost: float, 
                     holding_cost_per_unit: float) -> float:
        """
        Calculate Economic Order Quantity (EOQ)
        
        Args:
            annual_demand: Total demand for the year
            ordering_cost: Cost per order
            holding_cost_per_unit: Cost to hold one unit per year
            
        Returns:
            Optimal order quantity
        """
        return np.sqrt((2 * annual_demand * ordering_cost) / holding_cost_per_unit)
    
    @staticmethod
    def calculate_reorder_point(daily_demand: float, lead_time_days: int,
                               safety_stock: float = 0) -> float:
        """
        Calculate reorder point
        
        Args:
            daily_demand: Average daily demand
            lead_time_days: Lead time in days
            safety_stock: Buffer stock for variability
            
        Returns:
            Reorder point quantity
        """
        return (daily_demand * lead_time_days) + safety_stock
    
    @staticmethod
    def abc_analysis(inventory_df: pd.DataFrame) -> Dict:
        """
        Perform ABC inventory classification
        - A items: High value, low quantity (~80% value, ~20% items)
        - B items: Medium value (~15% value, ~30% items)
        - C items: Low value, high quantity (~5% value, ~50% items)
        """
        inventory_df['total_value'] = inventory_df['quantity'] * inventory_df['unit_cost']
        inventory_df = inventory_df.sort_values('total_value', ascending=False)
        inventory_df['cumulative_pct'] = (
            inventory_df['total_value'].cumsum() / 
            inventory_df['total_value'].sum() * 100
        )
        
        abc_classification = {
            'A': inventory_df[inventory_df['cumulative_pct'] <= 80].to_dict('records'),
            'B': inventory_df[(inventory_df['cumulative_pct'] > 80) & 
                             (inventory_df['cumulative_pct'] <= 95)].to_dict('records'),
            'C': inventory_df[inventory_df['cumulative_pct'] > 95].to_dict('records')
        }
        return abc_classification


class DemandForecasting:
    """Demand forecasting and trend analysis"""
    
    @staticmethod
    def simple_moving_average(data: List[float], window: int = 3) -> List[float]:
        """Calculate simple moving average"""
        return [np.mean(data[max(0, i-window+1):i+1]) for i in range(len(data))]
    
    @staticmethod
    def exponential_smoothing(data: List[float], alpha: float = 0.3) -> List[float]:
        """
        Calculate exponential smoothing
        alpha: Smoothing factor (0-1, higher = more weight to recent data)
        """
        result = [data[0]]
        for i in range(1, len(data)):
            result.append(alpha * data[i] + (1 - alpha) * result[i-1])
        return result
    
    @staticmethod
    def calculate_demand_confidence(actual: List[float], 
                                   forecast: List[float]) -> float:
        """Calculate confidence level of forecast based on MAPE"""
        mape = np.mean(np.abs((np.array(actual) - np.array(forecast)) / 
                             np.array(actual))) * 100
        # Convert MAPE to confidence (higher accuracy = higher confidence)
        confidence = max(0, 100 - mape)
        return min(100, confidence)


class ShippingOptimization:
    """Shipping route and cost optimization"""
    
    @staticmethod
    def calculate_shipping_cost_metrics(shipment_df: pd.DataFrame) -> Dict:
        """Calculate key shipping metrics"""
        return {
            'avg_cost_per_shipment': shipment_df['cost_usd'].mean(),
            'avg_cost_per_km': (shipment_df['cost_usd'] / 
                               shipment_df['distance_km']).mean(),
            'cost_per_kg': (shipment_df['cost_usd'] / 
                           shipment_df['weight_kg']).mean(),
            'total_shipping_cost': shipment_df['cost_usd'].sum(),
            'avg_distance': shipment_df['distance_km'].mean(),
            'avg_weight': shipment_df['weight_kg'].mean()
        }
    
    @staticmethod
    def identify_carrier_performance(shipment_df: pd.DataFrame) -> Dict:
        """Analyze carrier performance and costs"""
        carrier_stats = {}
        for carrier in shipment_df['carrier'].unique():
            carrier_data = shipment_df[shipment_df['carrier'] == carrier]
            carrier_stats[carrier] = {
                'shipments': len(carrier_data),
                'avg_cost': carrier_data['cost_usd'].mean(),
                'total_cost': carrier_data['cost_usd'].sum(),
                'cost_per_km': (carrier_data['cost_usd'] / 
                               carrier_data['distance_km']).mean(),
                'avg_weight': carrier_data['weight_kg'].mean()
            }
        return carrier_stats
    
    @staticmethod
    def find_optimal_carrier(shipment_df: pd.DataFrame) -> str:
        """Find most cost-effective carrier"""
        carrier_performance = ShippingOptimization.identify_carrier_performance(
            shipment_df
        )
        return min(carrier_performance.items(), 
                  key=lambda x: x[1]['cost_per_km'])[0]


class SupplierAnalysis:
    """Supplier performance evaluation"""
    
    @staticmethod
    def calculate_supplier_score(on_time_rate: float, quality_score: float,
                                responsiveness: float = 50) -> float:
        """
        Calculate overall supplier score
        Weighted: On-time (40%), Quality (40%), Responsiveness (20%)
        """
        return (on_time_rate * 0.4 + quality_score * 0.4 + 
               responsiveness * 0.2)
    
    @staticmethod
    def identify_supplier_risk(on_time_rate: float, quality_score: float,
                              lead_time_days: int) -> str:
        """Identify supplier risk level"""
        score = SupplierAnalysis.calculate_supplier_score(
            on_time_rate, quality_score
        )
        
        if score >= 90:
            return 'Low Risk - Excellent Supplier'
        elif score >= 75:
            return 'Medium Risk - Acceptable Supplier'
        else:
            return 'High Risk - Monitor Closely'


class KPICalculator:
    """Calculate key performance indicators"""
    
    @staticmethod
    def on_time_delivery_rate(orders_df: pd.DataFrame) -> float:
        """Calculate on-time delivery percentage"""
        delivered_on_time = len(orders_df[
            (orders_df['status'] == 'Delivered') &
            (orders_df['fulfillment_date'] <= orders_df['estimated_date'])
        ])
        total_delivered = len(orders_df[orders_df['status'] == 'Delivered'])
        return (delivered_on_time / total_delivered * 100) if total_delivered > 0 else 0
    
    @staticmethod
    def fill_rate(inventory_df: pd.DataFrame) -> float:
        """Calculate fill rate (inventory above reorder point)"""
        adequate_stock = len(inventory_df[
            inventory_df['quantity'] > inventory_df['reorder_point']
        ])
        total_skus = len(inventory_df)
        return (adequate_stock / total_skus * 100) if total_skus > 0 else 0
    
    @staticmethod
    def inventory_turnover(cogs_annual: float, avg_inventory_value: float) -> float:
        """Calculate inventory turnover ratio"""
        return cogs_annual / avg_inventory_value if avg_inventory_value > 0 else 0
    
    @staticmethod
    def order_fulfillment_time(orders_df: pd.DataFrame) -> float:
        """Calculate average fulfillment time in days"""
        orders_df['fulfillment_time'] = (
            orders_df['fulfillment_date'] - orders_df['created_date']
        ).dt.days
        return orders_df['fulfillment_time'].mean()


def generate_analytics_report() -> Dict:
    """Generate comprehensive analytics report"""
    analytics = SupplyChainAnalytics()
    analytics.load_sample_data()
    
    # Inventory Analysis
    abc_analysis = InventoryOptimization.abc_analysis(analytics.inventory_data.copy())
    
    # Shipping Optimization
    shipping_metrics = ShippingOptimization.calculate_shipping_cost_metrics(
        analytics.shipment_data
    )
    optimal_carrier = ShippingOptimization.find_optimal_carrier(
        analytics.shipment_data
    )
    
    # Demand Forecasting
    sample_demand = [100, 110, 105, 115, 120, 125, 130, 128]
    sma = DemandForecasting.simple_moving_average(sample_demand, window=3)
    exponential = DemandForecasting.exponential_smoothing(sample_demand, alpha=0.3)
    
    report = {
        'timestamp': datetime.now().isoformat(),
        'inventory_analysis': {
            'abc_classification': {k: len(v) for k, v in abc_analysis.items()},
            'total_inventory_value': float(
                analytics.inventory_data['quantity'].sum() * 
                analytics.inventory_data['unit_cost'].mean()
            )
        },
        'shipping_optimization': {
            'metrics': shipping_metrics,
            'optimal_carrier': optimal_carrier
        },
        'demand_forecasting': {
            'sma_forecast': [round(x, 2) for x in sma],
            'exponential_forecast': [round(x, 2) for x in exponential]
        }
    }
    
    return report


if __name__ == '__main__':
    report = generate_analytics_report()
    print(json.dumps(report, indent=2, default=str))
