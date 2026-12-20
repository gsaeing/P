class MainAgent:
    def __init__(self):
        self.name = "MainEnterpriseAgent"
        self.agents = []
        self.company_vision = ""
        self.resource_budget = 0
        self.administration_history = []
        self.department_metrics = {}
        
        # Initialize specialized sustainability agents
        from agents.financial_planning_agent import FinancialPlanningAgent
        from agents.risk_management_agent import RiskManagementAgent
        from agents.growth_strategy_agent import GrowthStrategyAgent
        from agents.innovation_agent import InnovationAgent
        from agents.performance_metrics_agent import PerformanceMetricsAgent
        
        self.financial_planning = FinancialPlanningAgent()
        self.risk_management = RiskManagementAgent()
        self.growth_strategy = GrowthStrategyAgent()
        self.innovation = InnovationAgent()
        self.performance_metrics = PerformanceMetricsAgent()
    
    def set_vision(self, vision):
        self.company_vision = vision
    
    def allocate_budget(self, amount):
        self.resource_budget = amount
        # Also allocate to financial planning agent
        self.financial_planning.allocate_budget("main_budget", amount, "overall_operations", "high")
    
    def add_agent(self, agent):
        self.agents.append(agent)
        # Update department metrics when agent added
        dept = agent.department if hasattr(agent, 'department') else 'unknown'
        if dept not in self.department_metrics:
            self.department_metrics[dept] = {"agents": 0, "tasks": 0, "status": "active"}
        self.department_metrics[dept]["agents"] += 1
        
        # Integrate specialized agents if applicable
        if hasattr(agent, 'name'):
            agent_name = agent.name.lower()
            if "financial" in agent_name or "financial" in str(type(agent)).lower():
                pass  # Already integrated via financial_planning
            if "risk" in agent_name or "risk" in str(type(agent)).lower():
                pass  # Already integrated via risk_management
            if "growth" in agent_name or "growth" in str(type(agent)).lower():
                pass  # Already integrated via growth_strategy
            if "innovation" in agent_name or "innovation" in str(type(agent)).lower():
                pass  # Already integrated via innovation
            if "performance" in agent_name or "performance" in str(type(agent)).lower():
                pass  # Already integrated via performance_metrics
    
    def administer_company(self, strategy):
        coverage = self._validate_department_coverage()
        
        if not coverage["coverage_ok"]:
            print(f"COVERAGE ALERT: Missing departments {coverage['missing_departments']}")
        
        results = []
        for agent in self.agents:
            result = agent.execute(strategy)
            results.append(result)
            
            # Track administration history
            self.administration_history.append({
                "timestamp": len(self.administration_history) + 1,
                "strategy": strategy,
                "agent": agent.name if hasattr(agent, 'name') else "unknown",
                "result": result
            })
        
        # Execute financial planning analysis
        financial_summary = self.financial_planning.get_financial_summary()
        
        # Execute risk management analysis
        risk_dashboard = self.risk_management.get_risk_dashboard()
        
        # Execute growth strategy evaluation
        growth_dashboard = self.growth_strategy.get_growth_dashboard()
        
        # Execute innovation assessment
        innovation_dashboard = self.innovation.get_innovation_dashboard()
        
        # Execute performance metrics assessment
        performance_dashboard = self.performance_metrics.get_performance_dashboard()
        
        return {
            "vision": self.company_vision,
            "budget": self.resource_budget,
            "strategy": strategy,
            "agent_results": results,
            "department_coverage": coverage,
            "financial_summary": financial_summary,
            "risk_dashboard": risk_dashboard,
            "growth_dashboard": growth_dashboard,
            "innovation_dashboard": innovation_dashboard,
            "performance_dashboard": performance_dashboard,
            "total_agent_results": len(results)
        }
    
    def get_company_sustainability_report(self):
        """Generate comprehensive sustainability and evolution report"""
        return {
            "company_vision": self.company_vision,
            "financial_health": self.financial_planning.get_financial_summary(),
            "risk_assessment": self.risk_management.get_risk_dashboard(),
            "growth_trajectory": self.growth_strategy.get_growth_dashboard(),
            "innovation_status": self.innovation.get_innovation_dashboard(),
            "performance_metrics": self.performance_metrics.get_performance_dashboard(),
            "department_coverage": self._validate_department_coverage(),
            "report_generated": __import__('datetime').datetime.now()
        }
    
    def _validate_department_coverage(self):
        configured_depts = self._get_configured_departments()
        agent_departments = {a.department for a in self.agents if hasattr(a, 'department')}
        
        missing = set(configured_depts.keys()) - agent_departments
        extra = agent_departments - set(configured_depts.keys())
        
        return {
            "configured": configured_depts,
            "agent_mappings": {a.department: a.name for a in self.agents if hasattr(a, 'department') and a.department},
            "missing_departments": missing,
            "extra_agents": extra,
            "coverage_ok": len(missing) == 0
        }
    
    def _get_configured_departments(self):
        departments = {}
        try:
            with open('configs/enterprise.conf', 'r') as f:
                in_departments = False
                for line in f:
                    line = line.strip()
                    if line == '[departments]':
                        in_departments = True
                        continue
                    if line.startswith('[') and line.endswith(']'):
                        in_departments = False
                        continue
                    if in_departments and '=' in line:
                        key, value = line.split('=', 1)
                        departments[key.strip()] = value.strip()
        except FileNotFoundError:
            pass
        return departments