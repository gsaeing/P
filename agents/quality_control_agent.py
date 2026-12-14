class QualityControlAgent:
    def __init__(self):
        self.name = "QualityControlAgent"
        service_standards = {
            "ipm": {
                "min_effectiveness": 90,  # percentage
                "max_cycle_time": 21,  # days
                "required_reports": ["initial_assessment", "treatment_plan", "follow_up_1", "follow_up_2", "closure"],
                "certification_required": "IPM Colombia",
                "quality_metrics": ["reduction_percentage", "client_satisfaction", "reinfestation_rate"]
            },
            "tank_cleaning": {
                "min_effectiveness": 95,
                "max_cycle_time": 30,
                "required_reports": ["pre_cleaning_assessment", "cleaning_report", "water_quality_test", "closure"],
                "certification_required": "Certificación Técnica Ambiental",
                "quality_metrics": ["cleaning_success_rate", "water_quality_improvement", "client_satisfaction"]
            },
            "special_services": {
                "min_effectiveness": 90,
                "max_cycle_time": 30,
                "required_reports": ["pre_service_diag", "service_execution", "post_service_validation"],
                "certification_required": "DIAN/INVIMA",
                "quality_metrics": ["compliance_rate", "service_completeness", "emergency_response_time"]
            }
        }
        self.service_standards = service_standards
        self.performance_history = []
        self.status = "initialized"
    
    def evaluate_service_quality(self, service_type, service_data):
        """Evaluate service quality against standards"""
        standards = self.service_standards.get(service_type, {})
        if not standards:
            return {"error": f"Service type {service_type} not recognized"}
        
        metrics = standards.get("quality_metrics", [])
        evaluation = {
            "service_type": service_type,
            "evaluation_date": __import__('datetime').datetime.now(),
            "meets_standards": True,
            "detailed_metrics": {},
            "overall_score": 0,
            "recommendations": []
        }
        
        for metric in metrics:
            # Get actual value from service_data (simulated)
            actual_value = service_data.get(metric, 0)
            required = standards.get(metric, 80)
            
            # Calculate score for this metric
            metric_score = min(100, actual_value / required * 100) if required > 0 else 0
            evaluation["detailed_metrics"][metric] = {
                "actual": actual_value,
                "required": required,
                "score": round(metric_score, 1),
                "status": "EXCELENTE" if metric_score >= 90,
                "good" if 70 <= metric_score < 90 else "REGULAR"
            }
            
            # Update overall score (weighted average)
            evaluation["overall_score"] = round(
                (evaluation["overall_score"] * (len(evaluation["detailed_metrics"]) - 1) + metric_score) / 
                (len(evaluation["detailed_metrics"])), 1
            ) if evaluation["detailed_metrics"] else 0
        
        # Determine if meets standards (all metrics >= 80%)
        all_met = all(
            metrics_data.get("score", 0) >= 80 
            for metrics_data in evaluation["detailed_metrics"].values()
        )
        evaluation["meets_standards"] = all_met
        
        # Generate recommendations
        for metric, data in evaluation["detailed_metrics"].items():
            if data["status"] in ["REGULAR", "EXCELENTE"] and data["actual"] < data["required"] * 1.1:
                evaluation["recommendations"].append(
                    f"Aumentar el {metric} de {data['actual']} a la meta de {data['required']}"
                )
        
        # Store in history
        self.performance_history.append({
            "service_type": service_type,
            "evaluation": evaluation,
            "evaluation_date": __import__('datetime').datetime.now()
        })
        
        return evaluation
    
    def check_certification_compliance(self, service_type, technician_certifications):
        """Check if technician certifications meet requirements"""
        standards = self.service_standards.get(service_type, {})
        required_cert = standards.get("certification_required", "")
        
        compliance = {
            "service_type": service_type,
            "certification_required": required_cert,
            "technician_count_checked": len(technician_certifications),
            "all_compliant": True,
            "non_compliant_technicians": [],
            "compliance_rate": 100,
            "last_check": __import__('datetime').datetime.now()
        }
        
        for tech_id, cert_info in technician_certifications.items():
            cert_valid = cert_info.get("valid_until", "") and \
                        __import__('datetime').datetime.now() <= __import__('datetime').datetime.strptime(cert_info.get("valid_until", ""), "%Y-%m-%d")
            cert_matches = cert_info.get("type", "") == required_cert.split(":")[-1].strip() if ":" in required_cert else True
            
            if not cert_valid or not cert_matches:
                compliance["all_compliant"] = False
                compliance["non_compliant_technicians"].append({
                    "technician_id": tech_id,
                    "missing": "certification expirada" if not cert_valid else "tipo de certificación incorrecto",
                    "cert_info": cert_info
                })
        
        if compliance["non_compliant_technicians"]:
            compliance["compliance_rate"] = round(
                (len(technician_certifications) - len(compliance["non_compliant_technicians"])) / 
                len(technician_certifications) * 100, 1
            ) if technician_certifications else 0
        
        return compliance
    
    def generate_quality_report(self, evaluation_data=None):
        """Generate comprehensive quality report"""
        if evaluation_data is None:
            # Use last evaluation if available
            if self.performance_history:
                evaluation_data = self.performance_history[-1]["evaluation"]
            else:
                return {"error": "No evaluation data available"}
        
        report = f"""
# REPORTE DE CALIDAD - SOLUCIONES AMBIENTALES SAS
Fecha: {__import__('datetime').datetime.now().strftime('%Y-%m-%d %H:%M:%S')}

SERVICIO EVALUADO: {evaluation_data['service_type'].upper()}
CUMPLE CON ESTÁNDARES: {'SÍ' if evaluation_data['meets_standards'] else 'NO'}
Puntuación General: {evaluation_data['overall_score']}/100

DETALLE DE MÉTRICAS:
"""
        for metric, data in evaluation_data.get("detailed_metrics", {}).items():
            report += f"""
{metric.upper()}:
  - Real: {data['actual']}
  - Meta Requerida: {data['required']}
  - Puntuación: {data['score']}/100 ({data['status']})
"""
        
        report += f"""
RECOMENDACIONES:
"""
        for rec in evaluation_data.get("recommendations", []):
            report += f"• {rec}\n"
        
        report += f"""
ESTADO OPERACIONAL: {'EXCELENTE' if evaluation_data['meets_standards'] else 'MEJORA NECESARIA'}
Puntuación por umbral:
  - EXCELENTE: 90-100
  - BUENO: 70-89
  - REGULAR: Debajo de 70
"""
        return report