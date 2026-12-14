class OperationsOptimizationAgent:
    def __init__(self):
        self.name = "OperationsOptimizationAgent"
        self.operational_flow = {}
        self.resource_allocation = {}
        self.technician_schedule = {}
        self.equipment_status = {}
        self.performance_metrics = {}
        self.status = "initialized"
    
    def optimize_operational_flow(self, current_flow, target_flow):
        """Optimize the core operational flow of pest control services"""
        optimization = {
            "current_flow": current_flow,
            "target_flow": target_flow,
            "efficiency_gain": round((target_flow - current_flow) / current_flow * 100, 1) if current_flow > 0 else 0,
            "optimization_steps": [
                "Rediseño de rutas técnicas",
                "Eliminación de tiempos muertos",
                "Estándarización de procedimientos",
                "Integración de telemetría en tiempo real"
            ],
            "implementation_timeline": "4-6 weeks",
            "expected_improvement": "25-30% increase in daily service capacity"
        }
        self.operational_flow = optimization
        return optimization
    
    def allocate_resources(self, available_resources, demand_by_service):
        """Optimize resource allocation across all service lines"""
        allocation = {}
        total_demand = sum(demand_by_service.values())
        
        for service, demand in demand_by_service.items():
            # Priority-based allocation with equity consideration
            priority_weights = {
                "ipm": 0.40,    # Manejo Integrado de Plagas - core
                "tank_cleaning": 0.30,  # Lavado de Tanques
                "special_services": 0.30  # Servicios Especiales
            }
            weight = priority_weights.get(service, 0.10)
            allocated = min(demand, int(available_resources * weight * 1.2))  # 20% buffer
            allocation[service] = {
                "allocated": allocated,
                "remaining_demand": max(0, demand - allocated),
                "utilization_rate": round(allocated / demand * 100, 1) if demand > 0 else 0,
                "efficiency": "optimal" if allocated >= demand else "suboptimal"
            }
        
        # redistribute any remaining resources to balance
        total_allocated = sum(a["allocated"] for a in allocation.values())
        remaining = available_resources - total_allocated
        if remaining > 0 and any(a["efficiency"] == "suboptimal" for a in allocation.values()):
            # Give remaining to most suboptimal
            most_suboptimal = min(allocation.keys(), key=lambda k: allocation[k]["utilization_rate"])
            allocation[most_suboptimal]["allocated"] += remaining
            allocation[most_suboptimal]["remaining_demand"] = max(0, demand_by_service[most_suboptimal] - allocation[most_suboptimal]["allocated"])
            allocation[most_suboptimal]["efficiency"] = "optimal" if allocation[most_suboptimal]["allocated"] >= demand_by_service[most_suboptimal] else "suboptimal"
        
        self.resource_allocation = allocation
        return allocation
    
    def optimize_technician_schedule(self, technicians_available, services_scheduled, constraints=None):
        """Optimize technician scheduling for maximum efficiency"""
        schedule = {
            "total_technicians": technicians_available,
            "services_scheduled": services_scheduled,
            "schedule_efficiency": round(services_scheduled / technicians_available * 100, 1) if technicians_available > 0 else 0,
            "daily_schedules": [],
            "optimization_notes": []
        }
        
        # Simple round-robin with priority weighting
        tech_count = technicians_available
        service_priorities = {"ipm": 1.0, "tank_cleaning": 0.8, "special_services": 0.9}
        
        for day in range(5):  # Monday-Friday
            daily_slots = technicians_available
            assignments = {}
            remaining_services = list(services_scheduled.keys())
            
            while daily_slots > 0 and remaining_services:
                # Assign by priority
                remaining_services.sort(key=lambda s: service_priorities.get(s, 0.5), reverse=True)
                
                for service in remaining_services[:]:
                    if daily_slots <= 0:
                        break
                    # Assign one shift of this service
                    assignments[service] = assignments.get(service, 0) + 1
                    daily_slots -= 1
                    remaining_services.remove(service)
            
            # Handle any remaining services overflow
            if remaining_services:
                overflow = ", ".join(remaining_services[:3])
                schedule["optimization_notes"].append(
                    f"Día {day+1}: {len(remaining_services)} servicios sin asignar (principal: {overflow})"
                )
            
            schedule["daily_schedules"].append({
                "day": ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"][day],
                "technicians_used": technicians_available - daily_slots,
                "assignments": assignments,
                "efficiency": round((technicians_available - daily_slots) / technicians_available * 100, 1)
            })
        
        self.technician_schedule = schedule
        return schedule
    
    def monitor_equipment_status(self, equipment_list):
        """Monitor and optimize equipment status"""
        status = {
            "total_equipment": len(equipment_list),
            "operational": 0,
            "maintenance": 0,
            "out_of_service": 0,
            "efficiency_rate": 0,
            "equipment_details": []
        }
        
        for eq in equipment_list:
            status_key = eq.get("status", "unknown")
            if status_key == "operational":
                status["operational"] += 1
            elif status_key == "maintenance":
                status["maintenance"] += 1
            elif status_key == "out_of_service":
                status["out_of_service"] += 1
            
            status["equipment_details"].append({
                "id": eq.get("id", "unknown"),
                "type": eq.get("type", "unknown"),
                "status": status_key,
                "last_maintenance": eq.get("last_maintenance", "unknown"),
                "next_maintenance": eq.get("next_maintenance", "unknown"),
                "efficiency": eq.get("efficiency", 100)
            )
        
        total = status["operational"] + status["maintenance"] + status["out_of_service"]
        if total > 0:
            status["efficiency_rate"] = round(status["operational"] / total * 100, 1)
        
        self.equipment_status = status
        return status
    
    def get_operations_dashboard(self):
        """Return comprehensive operations dashboard"""
        return {
            "agent_name": self.name,
            "operational_efficiency": self.operational_flow.get("efficiency_gain", 0),
            "resource_utilization": {
                service: data["utilization_rate"] 
                for service, data in self.resource_allocation.items()
            },
            "technician_utilization": self.technician_schedule.get("schedule_efficiency", 0),
            "equipment_efficiency": self.equipment_status.get("efficiency_rate", 0),
            "overall_status": "optimal" if all([
                self.operational_flow.get("efficiency_gain", 0) > 20,
                all(data["utilization_rate"] >= 80 for data in self.resource_allocation.values()),
                self.technician_schedule.get("schedule_efficiency", 0) >= 85,
                self.equipment_status.get("efficiency_rate", 0) >= 90
            ]) else "needs_improvement"
        }