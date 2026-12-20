class PerformanceMetricsAgent:
    def __init__(self):
        self.name = "PerformanceMetricsAgent"
        self.kpi_definitions = {}
        self.kpi_readings = {}
        self.roi_tracking = []
        self.financial_kpis = {}
        self.operational_kpis = {}
        self.customer_kpis = {}
        self.status = "initialized"
        self.reference_date = __import__('datetime').datetime.now()
    
    def define_kpi(self, kpi_name, kpi_type, target_value, measurement_unit, 
                   frequency, department_responsible_department, description=""):
        """Define a new KPI for tracking"""
        kpi_definition = {
            "kpi_id": len(self.kpi_definitions) + 1,
            "kpi_name": kpi_name,
            "kpi_type": kpi_type,  # "financial", "operational", "customer", "strategic"
            "target_value": target_value,
            "measurement_unit": measurement_unit,
            "frequency": frequency,  # "daily", "weekly", "monthly", "quarterly", "annually"
            "department": department_responsible_department,
            "description": description,
            "created_at": __import__('datetime').datetime.now()
        }
        
        self.kpi_definitions[kpi_name] = kpi_definition
        self.kpi_readings[kpi_name] = []
        
        return kpi_definition
    
    def record_kpi_reading(self, kpi_name, value, reading_date=None, notes=""):
        """Record a KPI reading/measurement"""
        if kpi_name not in self.kpi_definitions:
            return {"error": f"KPI {kpi_name} not defined. Use define_kpi() first."}
        
        reading = {
            "reading_id": len(self.kpi_readings.get(kpi_name, [])) + 1,
            "kpi_name": kpi_name,
            "value": value,
            "reading_date": reading_date or __import__('datetime').datetime.now(),
            "notes": notes
        }
        
        if kpi_name not in self.kpi_readings:
            self.kpi_readings[kpi_name] = []
        
        self.kpi_readings[kpi_name].append(reading)
        return reading
    
    def calculate_roi(self, investment_amount, net_profit, time_period_months=None):
        """Calculate Return on Investment"""
        roi_percentage = (net_profit / investment_amount) * 100 if investment_amount > 0 else 0
        
        roi_tracking_entry = {
            "investment_amount": investment_amount,
            "net_profit": net_profit,
            "roi_percentage": round(roi_percentage, 2),
            "time_period_months": time_period_months,
            "calculation_date": __import__('datetime').datetime.now()
        }
        
        self.roi_tracking.append(roi_tracking_entry)
        return roi_tracking_entry
    
    def evaluate_financial_kpis(self):
        """Evaluate all financial KPIs and provide insights"""
        financial_kpis = {}
        
        for kpi_name, definition in self.kpi_definitions.items():
            if definition["kpi_type"] == "financial" and kpi_name in self.kpi_readings:
                readings = self.kpi_readings[kpi_name]
                if readings:
                    values = [r["value"] for r in readings]
                    latest_reading = readings[-1]
                    
                    target = definition["target_value"]
                    unit = definition["measurement_unit"]
                    frequency = definition["frequency"]
                    
                    # Calculate performance against target
                    if isinstance(target, (int, float)):
                        performance_pct = (values[-1] / target * 100) if target > 0 else 0
                    else:
                        performance_pct = 0
                    
                    # Trend analysis (last 3 readings vs earlier readings)
                    trend = "stable"
                    if len(values) >= 6:
                        first_half_avg = sum(values[:len(values)//2]) / (len(values)//2)
                        second_half_avg = sum(values[len(values)//2:]) / (len(values) - len(values)//2)
                        if second_half_avg > first_half_avg * 1.05:
                            trend = "improving"
                        elif second_half_avg < first_half_avg * 0.95:
                            trend = "declining"
                    
                    financial_kpis[kpi_name] = {
                        "kpi_name": kpi_name,
                        "current_value": values[-1],
                        "target_value": target,
                        "performance_percentage": round(performance_pct, 2),
                        "unit": unit,
                        "readings_count": len(values),
                        "trend": trend,
                        "latest_reading_date": latest_reading["reading_date"].strftime("%Y-%m-%d"),
                        "notes": latest_reading.get("notes", "")
                    }
        
        self.financial_kpis = financial_kpis
        return financial_kpis
    
    def evaluate_operational_kpis(self):
        """Evaluate all operational KPIs"""
        operational_kpis = {}
        
        for kpi_name, definition in self.kpi_definitions.items():
            if definition["kpi_type"] == "operational" and kpi_name in self.kpi_readings:
                readings = self.kpi_readings[kpi_name]
                if readings:
                    values = [r["value"] for r in readings]
                    latest_reading = readings[-1]
                    
                    target = definition["target_value"]
                    unit = definition["measurement_unit"]
                    
                    performance_pct = (values[-1] / target * 100) if isinstance(target, (int, float)) and target > 0 else 0
                    
                    operational_kpis[kpi_name] = {
                        "kpi_name": kpi_name,
                        "current_value": values[-1],
                        "target_value": target,
                        "performance_percentage": round(performance_pct, 2),
                        "unit": unit,
                        "readings_count": len(values),
                        "latest_reading_date": latest_reading["reading_date"].strftime("%Y-%m-%d")
                    }
        
        self.operational_kpis = operational_kpis
        return operational_kpis
    
    def evaluate_customer_kpis(self):
        """Evaluate all customer-related KPIs"""
        customer_kpis = {}
        
        for kpi_name, definition in self.kpi_definitions.items():
            if definition["kpi_type"] == "customer" and kpi_name in self.kpi_readings:
                readings = self.kpi_readings[kpi_name]
                if readings:
                    values = [r["value"] for r in readings]
                    latest_reading = readings[-1]
                    
                    target = definition["target_value"]
                    unit = definition["measurement_unit"]
                    
                    performance_pct = (values[-1] / target * 100) if isinstance(target, (int, float)) and target > 0 else 0
                    
                    customer_kpis[kpi_name] = {
                        "kpi_name": kpi_name,
                        "current_value": values[-1],
                        "target_value": target,
                        "performance_percentage": round(performance_pct, 2),
                        "unit": unit,
                        "readings_count": len(values),
                        "latest_reading_date": latest_reading["reading_date"].strftime("%Y-%m-%d")
                    }
        
        self.customer_kpis = customer_kpis
        return customer_kpis
    
    def get_performance_dashboard(self):
        """Return comprehensive performance dashboard"""
        # Evaluate all KPI categories
        financial = self.evaluate_financial_kpis()
        operational = self.evaluate_operational_kpis()
        customer = self.evaluate_customer_kpis()
        
        # Calculate overall performance score
        all_performances = []
        for kpi_data in list(financial.values()) + list(operational.values()) + list(customer.values()):
            perf_pct = kpi_data.get("performance_percentage", 0)
            all_performances.append(perf_pct)
        
        overall_score = round(sum(all_performances) / len(all_performances), 2) if all_performances else 0
        
        # Count KPIs by performance level
        excellent = len([p for p in all_performances if p >= 90])
        good = len([p for p in all_performances if 70 <= p < 90])
        needs_improvement = len([p for p in all_performances if 50 <= p < 70])
        poor = len([p for p in all_performances if p < 50])
        
        return {
            "agent_name": self.name,
            "overall_performance_score": overall_score,
            "total_kpis_tracked": len(financial) + len(operational) + len(customer),
            "kpis_excellent": excellent,
            "kpis_good": good,
            "kpis_needs_improvement": needs_improvement,
            "kpis_poor": poor,
            "financial_kpis_count": len(financial),
            "operational_kpis_count": len(operational),
            "customer_kpis_count": len(customer),
            "dashboard_generated": __import__('datetime').datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }