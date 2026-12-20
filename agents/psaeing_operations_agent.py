class PSAEINGOperationsAgent:
    def __init__(self):
        self.name = "PSAEINGOperationsAgent"
        self.operations_data = {}
        self.platform_metrics = {}
        self.recommendations = []
        self.board_report = {}
        self.module_status = {}
        self.department_performance = {}
    
    def parse_platform_info(self, meta_description):
        """Parse PSAEING v5 platform module information from metadata"""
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
        self.module_status = {}
        
        if meta_description:
            items = meta_description.split(", ")
            for item in items:
                for key, value in sectors.items():
                    if key in item.upper():
                        self.operations_data[key] = value
                        self.module_status[key] = "active"
                        break
                else:
                    # Module not recognized but mentioned
                    for key in sectors:
                        if key.lower() in item.lower():
                            self.operations_data[key] = f"Detected: {item}"
                            self.module_status[key] = "identified"
                            break
        
        return self.operations_data
    
    def analyze_operations_gaps(self, current_state="", target_state=""):
        """Analyze gaps between current and target operational state"""
        gaps = []
        data = self.operations_data or {}
        
        all_modules = {
            "CRM": {"critical": True, "description": "Customer Relationship Management"},
            "MIP": {"critical": True, "description": "Manejo Integrado de Plagas"}, 
            "Dashboard Visual": {"critical": True, "description": "Visual Dashboard"},
            "Ventas Mostrador TPV": {"critical": True, "description": "Punto de Venta"},
            "Caja Menor": {"critical": False, "description": "Caja Menor"},
            "Costeo e Inventarios": {"critical": True, "description": "Costing & Inventory"},
            "DIAN": {"critical": True, "description": "Compliance DIAN"},
            "Nómina PILA": {"critical": False, "description": "Nómina PILA"},
            "Analítica Financiera": {"critical": True, "description": "Financial Analytics"},
            "HSEQ": {"critical": True, "description": "HSEQ"}
        }
        
        for module, info in all_modules.items():
            module_present = module in data
            
            if not module_present:
                gaps.append({
                    "module": module,
                    "critical": info["critical"],
                    "description": info["description"],
                    "recommendation": self._get_module_recommendation(module),
                    "impact": "critical" if info["critical"] else "high",
                    "effort": "high" if info["critical"] else "medium"
                })
            elif module_present and self.module_status.get(module) == "active":
                # Module is present and active - check for optimization
                gaps.append({
                    "module": module,
                    "critical": info["critical"],
                    "description": info["description"],
                    "status": "active",
                    "optimization": "consider_optimization",
                    "impact": "medium",
                    "effort": "low"
                })
        
        # Calculate metrics
        total_modules = len(all_modules)
        identified_modules = len(data)
        critical_gaps = [g for g in gaps if g["critical"]]
        active_modules = len([g for g in gaps if g.get("status") == "active"])
        
        self.platform_metrics = {
            "total_modules": total_modules,
            "modules_identified": identified_modules,
            "modules_active": active_modules,
            "critical_gaps": len(critical_gaps),
            "gap_percentage": round(((total_modules - identified_modules) / total_modules) * 100, 1),
            "coverage_percentage": round((identified_modules / total_modules) * 100, 1)
        }
        
        self.recommendations = self._generate_recommendations(gaps)
        
        return {
            "operations_data": data,
            "platform_metrics": self.platform_metrics,
            "gaps": gaps,
            "recommendations": self.recommendations,
            "target_state": target_state
        }
    
    def _get_module_recommendation(self, module):
        """Get specific recommendation for a missing module"""
        recommendations = {
            "CRM": "Implement customer segmentation and personalized engagement strategy",
            "MIP": "Integrate preventive pest control protocols with digital monitoring",
            "Dashboard Visual": "Implement real-time operational dashboard with KPIs",
            "Ventas Mostrador TPV": "Integrate TPV with inventory and CRM for unified sales view",
            "Caja Menor": "Implement digital cash tracking and automated reconciliations",
            "Costeo e Inventarios": "Implement real-time costing and inventory management system",
            "DIAN": "Automate DIAN tax reporting and compliance monitoring",
            "Nómina PILA": "Automate social security contributions and payroll processing",
            "Analítica Financiera": "Implement predictive financial modeling and scenario analysis",
            "HSEQ": "Integrate health, safety, environment and quality metrics into dashboard"
        }
        return recommendations.get(module, "Review and implement required module")
    
    def _generate_recommendations(self, gaps):
        """Generate prioritized recommendations from gaps"""
        recs = []
        for gap in gaps:
            recs.append({
                "area": gap["module"],
                "recommendation": gap["recommendation"],
                "impact": gap["impact"],
                "effort": gap["effort"],
                "priority": "CRITICAL" if gap["critical"] else "HIGH" if gap["impact"] == "high" else "MEDIUM"
            })
        return recs
    
    def generate_board_report(self, annual_plan="", current_metrics={}):
        """Generate board of directors report"""
        total_modules = 10
        identified_modules = len(self.operations_data) if self.operations_data else 0
        gap_pct = self.platform_metrics.get("gap_percentage", 0)
        critical_cnt = self.platform_metrics.get("critical_gaps", 0)
        
        # Critical recommendations for board
        critical_recs = [
            r for r in self.recommendations 
            if r["impact"] == "critical"
        ]
        
        high_recs = [
            r for r in self.recommendations 
            if r["impact"] == "high"
        ]
        
        # Departmental alignment
        department_map = {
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
        
        # Department performance from active modules
        dept_performance = {}
        for module, info in department_map.items():
            if module in (self.operations_data or {}):
                dept_performance[info] = {
                    "status": "active",
                    "module": module,
                    "impact": "critical" if module in ["CRM", "MIP", "Dashboard Visual", "Ventas Mostrador TPV", "Costeo e Inventarios", "DIAN", "Analítica Financiera", "HSEQ"] else "medium"
                }
            else:
                dept_performance[info] = {
                    "status": "gap",
                    "module": module,
                    "impact": "critical" if module in ["CRM", "MIP", "Dashboard Visual", "Ventas Mostrador TPV", "Costeo e Inventarios", "DIAN", "Analítica Financiera", "HSEQ"] else "medium"
                }
        
        self.board_report = {
            "report_date": "2024-12-13",
            "platform": "PSAEING v5 - SAEING SAS",
            "report_type": "Operational Gap Analysis & Board Recommendations",
            "total_operational_modules": total_modules,
            "modules_identified": identified_modules,
            "modules_active": self.platform_metrics.get("modules_active", 0),
            "coverage_percentage": self.platform_metrics.get("coverage_percentage", 0),
            "gap_percentage": gap_pct,
            "critical_gaps": critical_cnt,
            "annual_plan_current": annual_plan[:60] + "..." if annual_plan and len(annual_plan) > 60 else (annual_plan or "No plan specified"),
            "critical_recommendations": critical_recs,
            "high_impact_recommendations": high_recs,
            "departmental_alignment": department_map,
            "department_performance": dept_performance,
            "board_recommendations": self._format_recommendations_for_board(critical_recs, high_recs)
        }
        
        return self.board_report
    
    def _format_recommendations_for_board(self, critical, high):
        """Format recommendations for board presentation"""
        formatted = []
        
        for rec in critical:
            formatted.append({
                "priority": "CRITICAL",
                "area": rec["area"],
                "action": rec["recommendation"],
                "impact": rec["impact"],
                "effort": rec["effort"],
                "focus": "IMMEDIATE ACTION REQUIRED"
            })
        
        for rec in high:
            formatted.append({
                "priority": "HIGH",
                "area": rec["area"],
                "action": rec["recommendation"],
                "impact": rec["impact"],
                "effort": rec["effort"],
                "focus": "STRONG RECOMMENDATION"
            })
        
        return formatted