# Business lines configuration for SAEING SAS
SAEING_BUSINESS_LINES = {
    "plagas": {
        "name": "Manejo Integral de Plagas",
        "specialization": "Control de plagas y manejo ambiental",
        "department": "operations",
        "description": "Servicios integrales de manejo de plagas para propiedad horizontal e industrial",
        "key_services": ["Control de insectos", "Raticida", "Desinfección", "Tratamiento PTAR"]
    },
    "ptar": {
        "name": "PTAR (Plantase de Tratamiento de Aguas Residuales)",
        "specialization": "Tratamiento de aguas residuales",
        "department": "operations",
        "description": "Diseño, operación y mantenimiento de PTAR con modelo BOT inversión cero",
        "key_services": ["Análisis de agua", "Tratamiento químico", "Monitoreo continuo", "Certificación INVIMA"]
    },
    "hogar": {
        "name": "SAEING Hogar",
        "specialization": "Control de plagas residencial",
        "department": "operations",
        "description": "Servicios de control de plagas para propiedades horizontales con suscripción mensual",
        "key_services": ["Control de cucarachas", "Control de mosquitos", "Prevención de roedores", "Tratamiento biodegradable"]
    },
    "hse": {
        "name": "HSEQ",
        "specialization": "Health, Safety, Environment and Quality",
        "department": "compliance",
        "description": "Integración de salud, seguridad, medio ambiente y calidad en operaciones",
        "key_services": ["Auditorías HSEQ", "Capacitación en seguridad", "Gestión ambiental", "Control de calidad"]
    }
}

class SaeingBusinessLineAgent:
    def __init__(self, name, specialization, department, description, key_services):
        self.name = name
        self.specialization = specialization
        self.department = department
        self.description = description
        self.key_services = key_services
        self.metrics = {
            "services_offered": len(key_services),
            "department_coverage": department,
            "specialization_depth": specialization,
            "active_projects": 0,
            "client_satisfaction": 0.0,
            "revenue_generated": 0.0
        }
        self.project_history = []
        self.status = "ready"
    
    def execute(self, task):
        """Execute a business line task"""
        self.status = "working"
        
        # Determine which services apply to this task
        applicable_services = [
            svc for svc in self.key_services 
            if any(kw in task.lower() for kw in svc.lower().split())
        ]
        
        execution_result = {
            "agent": self.name,
            "business_line": self.name,
            "department": self.department,
            "task": task,
            "specialization": self.specialization,
            "status": "completed",
            "applicable_services": applicable_services,
            "services_count": len(applicable_services)
        }
        
        # Update metrics
        self.metrics["active_projects"] += 1
        self.metrics["services_offered"] = len(self.key_services)
        
        # Track task history
        self.project_history.append({
            "task": task,
            "result": execution_result,
            "timestamp": len(self.project_history) + 1
        })
        
        # Cap active projects at reasonable number
        if self.metrics["active_projects"] > 50:
            self.metrics["active_projects"] = 50
        
        self.status = "idle" if execution_result["status"] == "completed" else "error"
        return execution_result
    
    def update_metrics(self, metric_key, value):
        """Update specific metrics"""
        if metric_key in self.metrics:
            self.metrics[metric_key] = round(value, 2) if isinstance(value, float) else value
        else:
            self.metrics[metric_key] = value
        return self.metrics[metric_key]
    
    def add_project(self):
        """Increment project counter"""
        self.metrics["active_projects"] = min(
            self.metrics.get("active_projects", 0) + 1, 100
        )
        return self.metrics["active_projects"]
    
    def get_performance_summary(self):
        """Get comprehensive performance summary"""
        return {
            "agent_name": self.name,
            "business_line": self.name,
            "department": self.department,
            "specialization": self.specialization,
            "description": self.description[:80] + "..." if len(self.description) > 80 else self.description,
            "key_services": self.key_services,
            "metrics": self.metrics,
            "status": self.status,
            "project_count": len(self.project_history)
        }