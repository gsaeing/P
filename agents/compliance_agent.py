class ComplianceAgent:
    def __init__(self, company_nit):
        self.name = "ComplianceAgent"
        self.company_nit = company_nit
        self.regulatory_framework = {
            "colombia": {
                "authorities": ["DIAN", "INVIMA", "CAR (Corporaciones Autónomas Regionales)", "CODESP"],
                "key_regulations": [
                    "Decreto 1076 de 2015 (SG-SST)",
                    "Resolución 933 de 2010 (INVIMA)",
                    "Ley 9 de 1979 (Codea)",
                    "Decreto 1078 de 2015 (Gestión de residuos)",
                    "Acuerdos ambientales regionales"
                ],
                "key_areas": ["manejo_residuos", "empleo", "seguridad", "medio_ambiente", "tributario"]
            }
        }
        self.compliance_status = {}
        self.certifications = {}
        self.audit_schedule = []
        self.status = "initialized"
    
    def check_regulatory_compliance(self, area, current_status):
        """Check compliance for a specific regulatory area"""
        compliance = {
            "area": area,
            "company_nit": self.company_nit,
            "current_status": current_status,
            "required_status": self.regulatory_framework["colombia"].get("key_regulations", []),
            "compliance_rate": 0,
            "gaps": [],
            "action_items": [],
            "last_check": __import__('datetime').datetime.now()
        }
        
        # Simulate compliance check based on common industry status
        compliance_checks = {
            "manejo_residuos": {
                "current_status": "85% cumplimiento",
                "gaps": ["Falta documentación de algunos traslados de residuos"],
                "action_items": ["Actualizar manifest de residuos peligrosos", "Capacitación al personal de campo"]
            },
            "empleo": {
                "current_status": "92% cumplimiento",
                "gaps": [],
                "action_items": ["Mantener actualización de contratos de trabajo"]
            },
            "seguridad": {
                "current_status": "88% cumplimiento",
                "gaps": ["Algunos equipos sin EPP certificado"],
                "action_items": ["Renovar certificados EPP para todo el personal"]
            },
            "medio_ambiente": {
                "current_status": "90% cumplimiento",
                "gaps": ["Informe anual de huella de carbono pendiente"],
                "action_items": ["Calcular y reportar huella de carbono 2026"]
            },
            "tributario": {
                "current_status": "95% cumplimiento",
                "gaps": [],
                "action_items": ["Declaraciones tributarias al día"]
            }
        }
        
        area_data = compliance_checks.get(area, {"current_status": "Desconocido", "gaps": [], "action_items": []})
        
        compliance["current_status"] = area_data["current_status"]
        compliance["gaps"] = area_data["gaps"]
        compliance["action_items"] = area_data["action_items"]
        
        # Calculate compliance rate
        # Simplified: based on gaps count
        gap_count = len(area_data.get("gaps", []))
        compliance_rate = max(0, 100 - gap_count * 15)
        compliance["compliance_rate"] = round(compliance_rate, 1)
        
        # Action items are already set from the check
        
        self.compliance_status[area] = compliance
        return compliance
    
    def update_certification(self, certification_type, valid_until, technicians_covered):
        """Update certification status for a certification type"""
        self.certifications[certification_type] = {
            "valid_until": valid_until,
            "technicians_covered": technicians_covered,
            "status": "VALID" if __import__('datetime').datetime.now() <= __import__('datetime').datetime.strptime(valid_until, "%Y-%m-%d") else "EXPIRED",
            "last_updated": __import__('datetime').datetime.now()
        }
        return self.certifications[certification_type]
    
    def generate_compliance_report(self):
        """Generate comprehensive compliance report"""
        total_areas = len(self.compliance_status)
        if total_areas == 0:
            return "No hay datos de cumplimiento disponibles"
        
        # Calculate overall compliance
        total_rate = sum(c["compliance_rate"] for c in self.compliance_status.values()) / total_areas
        total_gaps = sum(len(c["gaps"]) for c in self.compliance_status.values())
        total_actions = sum(len(c["action_items"]) for c in self.compliance_status.values())
        all_certs_valid = all(
            c["status"] == "VALID" 
            for c in self.certifications.values() 
            if c.get("status") != "EXPIRED"
        )
        
        report = f"""
# REPORTE DE CUMPLIMIENTO NORMATIVO
# Soluciones Ambientales e Ingenieriles SAS · NIT {self.company_nit}

================================================================================
ESTADO GENERAL DE CUMPLIMIENTO: {round(total_rate, 1)}/100
================================================================================

1. ÁREAS DE CUMPLIMIENTO DETALLADO:
--------------------------------------------------------------------------------
"""
        
        for area, status in self.compliance_status.items():
            report += f"""
{area.upper()}:
  - Tasa de cumplimiento: {status['compliance_rate']}%
  - Brechas identificadas: {len(status['gaps'])}
  - Acciones pendientes: {len(status['action_items'])}
  - Estado actual: {status['current_status']}
"""
        
        report += f"""
2. ESTADO DE CERTIFICACIONES:
--------------------------------------------------------------------------------
"""
        for cert_type, cert_data in self.certifications.items():
            report += f"""
{cert_type}:
  - Vigencia hasta: {cert_data['valid_until']}
  - Tecnólogos cubiertos: {cert_data['technicians_covered']}
  - Estado: {cert_data['status']}
"""
        
        report += f"""
3. PROGRAMA DE AUDITORÍA:
--------------------------------------------------------------------------------
"""
        for audit in self.audit_schedule:
            report += f"- {audit['type']}: Próxima fecha {audit['next_date'].strftime('%Y-%m-%d')}\n"
        
        report += f"""
4. RESUMEN EJECUTIVO:
--------------------------------------------------------------------------------
  - Tasa de cumplimiento general: {round(total_rate, 1)}/100
  - Total de brechas: {total_gaps}
  - Total de acciones pendientes: {total_actions}
  - Todas las certificaciones al día: {'SÍ' if all_certs_valid else 'NO'}
  - Próxima auditoría programada: {min(self.audit_schedule, key=lambda x: x['next_date'])['next_date'].strftime('%Y-%m-%d') if self.audit_schedule else 'No programada'}
  
  5. OBSERVACIONES FINALES:
  - La empresa mantiene un nivel de cumplimiento {'aceptable' if total_rate >= 80 else 'mejora necesaria'}.
  - Se recomienda abordar las {total_gaps} brechas identificadas en los próximos 30 días.
  - Mantener certificaciones siempre vigentes es crítico para la operación legal.
"""
        return report