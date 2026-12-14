class PSAEINGOperationsAgent:
    def __init__(self):
        self.name = "PSAEINGOperationsAgent"
        self.operations_data = {}
        self.platform_metrics = {}
        self.recommendations = []
        self.board_report = {}
    
    def parse_platform_info(self, meta_description):
        sectors = {
            "CRM": "Customer Relationship Management",
            "MIP": "Manejo Integrado de Plagas", 
            "Dashboard Visual": "Visual Dashboard",
            "Ventas Mostrador TPV": "POS Sales",
            "Caja Menor": "Cash Management",
            "Costeo e Inventarios": "Costing & Inventory",
            "DIAN": "Colombian Tax Authority compliance",
            "Nómina PILA": "Social Security Payroll",
            "Analítica Financiera": "Financial Analytics",
            "HSEQ": "Health, Safety, Environment, Quality"
        }
        
        self.operations_data = {}
        items = meta_description.split(", ")
        for item in items:
            for key, value in sectors.items():
                if key in item.upper():
                    self.operations_data[key] = value
                    break
        
        return self.operations_data
    
    def analyze_operations_gaps(self, current_state=""):
        gaps = []
        data = self.operations_data or {}
        
        if "CRM" not in data:
            gaps.append("CRM module not fully optimized - recommendation: implement customer segmentation")
        if "MIP" not in data:
            gaps.append("Manejo Integrado de Plagas - recommendation: integrate preventive pest control protocols")
        if "Dashboard Visual" not in data:
            gaps.append("Visual Dashboard missing - recommendation: implement real-time operational dashboard")
        if "Ventas Mostrador TPV" not in data:
            gaps.append("POS Sales optimization - recommendation: integrate TPV with inventory system")
        if "Caja Menor" not in data:
            gaps.append("Cash management opportunity - recommendation: implement digital cash tracking")
        if "Costeo e Inventarios" not in data:
            gaps.append("Costing & Inventory gaps - recommendation: implement real-time costing system")
        if "DIAN" not in data:
            gaps.append("DIAN compliance review - recommendation: ensure tax compliance automation")
        if "Nómina PILA" not in data:
            gaps.append("Payroll PILA optimization - recommendation: automate social security contributions")
        if "Analítica Financiera" not in data:
            gaps.append("Financial analytics gap - recommendation: implement predictive financial modeling")
        if "HSEQ" not in data:
            gaps.append("HSEQ compliance - recommendation: integrate health and safety metrics")
        
        self.platform_metrics = {
            "total_modules": len(sectors),
            "modules_identified": len(data),
            "gaps_detected": len(gaps),
            "gap_percentage": round((len(data) / len(sectors)) * 100, 1)
        }
        
        self.recommendations = self._generate_recommendations(gaps)
        return {
            "operations_data": data,
            "platform_metrics": self.platform_metrics,
            "gaps": gaps,
            "recommendations": self.recommendations
        }
    
    def _generate_recommendations(self, gaps):
        recs = []
        for gap in gaps:
            if "CRM" in gap:
                recs.append({
                    "area": "CRM",
                    "recommendation": "Implement customer segmentation and personalized engagement",
                    "impact": "high",
                    "effort": "medium"
                })
            if "MIP" in gap:
                recs.append({
                    "area": "MIP",
                    "recommendation": "Integrate preventive pest control protocols with digital monitoring",
                    "impact": "high",
                    "effort": "medium"
                })
            if "Dashboard Visual" in gap:
                recs.append({
                    "area": "Dashboard",
                    "recommendation": "Implement real-time operational dashboard with KPIs",
                    "impact": "critical",
                    "effort": "high"
                })
            if "Ventas Mostrador TPV" in gap:
                recs.append({
                    "area": "Sales",
                    "recommendation": "Integrate TPV with inventory and CRM for unified sales view",
                    "impact": "high",
                    "effort": "medium"
                })
            if "Caja Menor" in gap:
                recs.append({
                    "area": "Finance",
                    "recommendation": "Implement digital cash tracking and automated reconciliations",
                    "impact": "medium",
                    "effort": "low"
                })
            if "Costeo e Inventarios" in gap:
                recs.append({
                    "area": "Operations",
                    "recommendation": "Implement real-time costing and inventory management system",
                    "impact": "critical",
                    "effort": "high"
                })
            if "DIAN" in gap:
                recs.append({
                    "area": "Compliance",
                    "recommendation": "Automate DIAN tax reporting and compliance monitoring",
                    "impact": "critical",
                    "effort": "medium"
                })
            if "Nómina PILA" in gap:
                recs.append({
                    "area": "HR",
                    "recommendation": "Automate social security contributions and payroll processing",
                    "impact": "medium",
                    "effort": "medium"
                })
            if "Analítica Financiera" in gap:
                recs.append({
                    "area": "Finance",
                    "recommendation": "Implement predictive financial modeling and scenario analysis",
                    "impact": "critical",
                    "effort": "high"
                })
            if "HSEQ" in gap:
                recs.append({
                    "area": "HSEQ",
                    "recommendation": "Integrate health, safety, environment and quality metrics into dashboard",
                    "impact": "high",
                    "effort": "medium"
                })
        return recs
    
    def generate_board_report(self, annual_plan="", current_metrics={}):
        total_modules = 10
        identified_modules = len(self.operations_data) if self.operations_data else 0
        gap_pct = self.platform_metrics.get("gap_percentage", 0)
        
        self.board_report = {
            "report_date": "2024-12-13",
            "platform": "PSAEING v5 - SAEING SAS",
            "total_operational_modules": total_modules,
            "modules_identified": identified_modules,
            "coverage_percentage": round((identified_modules / total_modules) * 100, 1),
            "gap_percentage": gap_pct,
            "annual_plan_current": annual_plan[:50] + "..." if annual_plan and len(annual_plan) > 50 else annual_plan,
            "critical_recommendations": [
                r for r in self.recommendations if r["impact"] == "critical"
            ],
            "high_impact_recommendations": [
                r for r in self.recommendations if r["impact"] == "high"
            ],
            "departmental_alignment": self._align_with_departments(),
            "board_recommendations": self._format_for_board()
        }
        
        return self.board_report
    
    def _align_with_departments(self):
        return {
            "CRM": "Sales/Marketing Department",
            "MIP": "Operations/Environment Department", 
            "Dashboard Visual": "Executive/Management",
            "Ventas Mostrador TPV": "Sales Department",
            "Caja Menor": "Finance Department",
            "Costeo e Inventarios": "Operations/Finance Department",
            "DIAN": "Legal/Compliance Department",
            "Nómina PILA": "Human Resources",
            "Analítica Financiera": "Finance Department",
            "HSEQ": "HSEQ/Health & Safety Department"
        }
    
    def _format_for_board(self):
        formatted = []
        for rec in self.recommendations:
            formatted.append({
                "area": rec["area"],
                "recommendation": rec["recommendation"],
                "impact": rec["impact"],
                "effort": rec["effort"],
                "priority": "CRITICAL" if rec["impact"] == "critical" else "HIGH" if rec["impact"] == "high" else "MEDIUM"
            })
        return formatted