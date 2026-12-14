class InnovationAgent:
    def __init__(self):
        self.name = "InnovationAgent"
        self.rd_projects = []
        self.new_services = []
        self.patents = []
        self.technology_trends = []
        self.innovation_metrics = {}
        self.status = "initialized"
        self.focus_areas = ["technology", "services", "processes"]
    
    def start_rd_project(self, project_name, objective, focus_area, budget, timeline_months, 
                         team_members=None, kpis=None):
        """Start a research and development project"""
        project = {
            "project_id": len(self.rd_projects) + 1,
            "name": project_name,
            "objective": objective,
            "focus_area": focus_area,
            "budget": budget,
            "timeline_months": timeline_months,
            "team_members": team_members or [],
            "kpis": kpis or [],
            "status": "planning",
            "start_date": __import__('datetime').datetime.now(),
            "milestones": self._define_milestones(timeline_months),
            "progress": 0
        }
        
        self.rd_projects.append(project)
        return project
    
    def _define_milestones(self, timeline_months):
        """Define project milestones based on timeline"""
        milestones = []
        if timeline_months <= 3:
            milestones = [
                {"month": 1, "name": "Proyecto iniciado", "deliverable": "Plan de trabajo"},
                {"month": 3, "name": "Desarrollo completado", "deliverable": "Prototipo inicial"}
            ]
        elif timeline_months <= 6:
            milestones = [
                {"month": 1, "name": "Investigación fase 1", "deliverable": "Informe de hallazgos"},
                {"month": 3, "name": "Desarrollo fase 2", "deliverable": "Prototipo funcional"},
                {"month": 6, "name": "Proyecto finalizado", "deliverable": "Producto final"}
            ]
        else:
            milestones = [
                {"month": 1, "name": "Fase de investigación", "deliverable": "Informe preliminar"},
                {"month": 3, "name": "Desarrollo iterativo", "deliverable": "Versión beta"},
                {"month": 6, "name": "Prototipo evaluado", "deliverable": "Prototipo con feedback"},
                {"month": timeline_months, "name": "Proyecto completado", "deliverable": "Entregable final"}
            ]
        
        return milestones
    
    def launch_new_service(self, service_name, service_description, target_market, 
                          pricing_model, development_cost, expected_monthly_revenue,
                          launch_date=None, competitive_advantages=None):
        """Launch a new service based on R&D results"""
        service = {
            "service_id": len(self.new_services) + 1,
            "name": service_name,
            "description": service_description,
            "target_market": target_market,
            "pricing_model": pricing_model,
            "development_cost": development_cost,
            "expected_monthly_revenue": expected_monthly_revenue,
            "launch_date": launch_date or __import__('datetime').datetime.now(),
            "competitive_advantages": competitive_advantages or [],
            "status": "planned",
            "projected_roi": (expected_monthly_revenue * 12 / development_cost * 100) if development_cost > 0 else 0,
            "break_even_month": self._calculate_break_even(development_cost, expected_monthly_revenue)
        }
        
        self.new_services.append(service)
        return service
    
    def _calculate_break_even(self, development_cost, monthly_revenue):
        """Calculate break-even point in months"""
        if monthly_revenue <= 0:
            return float('inf')
        return development_cost / monthly_revenue
    
    def track_technology_trend(self, technology, trend_description, adoption_rate, 
                               industry_impact, relevance_to_company=True):
        """Track technology trends that could impact the business"""
        trend = {
            "technology": technology,
            "trend_description": trend_description,
            "adoption_rate": adoption_rate,
            "industry_impact": industry_impact,
            "relevance_to_company": relevance_to_company,
            "tracked_at": __import__('datetime').datetime.now()
        }
        
        self.technology_trends.append(trend)
        return trend
    
    def evaluate_innovation_metrics(self):
        """Calculate innovation performance metrics"""
        # Metrics from RD projects
        total_projects = len(self.rd_projects)
        completed_projects = len([p for p in self.rd_projects if p["status"] in ["completed", "launched"]])
        avg_progress = sum(p["progress"] for p in self.rd_projects) / total_projects if total_projects > 0 else 0
        
        # Metrics from new services
        total_services = len(self.new_services)
        revenue_-generating_services = len([s for s in self.new_services if s.get("projected_roi", 0) > 0])
        avg_projected_roi = sum(s.get("projected_roi", 0) for s in self.new_services) / total_services if total_services > 0 else 0
        
        # Technology trend adoption
        avg_adoption_rate = sum(t["adoption_rate"] for t in self.technology_trends) / total_services if self.technology_trends else 0
        
        metrics = {
            "total_rd_projects": total_projects,
            "completed_rd_projects": completed_projects,
            "rd_project_success_rate": round((completed_projects / total_projects * 100) if total_projects > 0 else 0, 2),
            "average_rd_progress": round(avg_progress, 2),
            "total_new_services": total_services,
            "revenue_generating_services": revenue_generating_services,
            "average_projected_roi": round(avg_projected_roi, 2),
            "technology_trends_tracked": len(self.technology_trends),
            "average_adoption_rate": round(avg_adoption_rate, 2),
            "innovation_efficiency_score": self._calculate_innovation_efficiency(
                completed_projects, revenue_generating_services, avg_projected_roi, avg_adoption_rate
            ),
            "assessment_date": __import__('datetime').datetime.now()
        }
        
        self.innovation_metrics = metrics
        return metrics
    
    def _calculate_innovation_efficiency(self, completed_projects, revenue_generating_services, 
                                         avg_projected_roi, avg_adoption_rate):
        """Calculate composite innovation efficiency score (0-100)"""
        # Weighted components
        project_efficiency = min(40, (completed_projects / max(1, len(self.rd_projects))) * 40)
        service_efficiency = min(30, (revenue_generating_services / max(1, len(self.new_services))) * 30)
        roi_efficiency = min(20, avg_projected_roi / 5)  # Normalize: 5% ROI = 20 points
        adoption_efficiency = min(10, avg_adoption_rate * 10)  # 10% adoption = 10 points
        
        total_efficiency = project_efficiency + service_efficiency + roi_efficiency + adoption_efficiency
        return round(min(100, total_efficiency), 2)
    
    def get_innovation_dashboard(self):
        """Return comprehensive innovation dashboard"""
        self.evaluate_innovation_metrics()
        
        return {
            "agent_name": self.name,
            "rd_projects_active": len([p for p in self.rd_projects if p["status"] in ["planning", "active"]]),
            "rd_projects_completed": len([p for p in self.rd_projects if p["status"] in ["completed", "launched"]]),
            "new_services_live": len([s for s in self.new_services if s["status"] == "live"]),
            "new_services_planned": len([s for s in self.new_services if s["status"] in ["planned", "launching"]]),
            "patents_filed": len(self.patents),
            "technology_trends_monitored": len(self.technology_trends),
            "innovation_efficiency_score": self.innovation_metrics.get("innovation_efficiency_score", 0),
            "focus_areas": self.focus_areas,
            "status": self.status
        }