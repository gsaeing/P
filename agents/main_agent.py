class MainAgent:
    def __init__(self):
        self.name = "MainEnterpriseAgent"
        self.agents = []
        self.company_vision = ""
        self.resource_budget = 0
        self.administration_history = []
        self.department_metrics = {}
    
    def set_vision(self, vision):
        self.company_vision = vision
    
    def allocate_budget(self, amount):
        self.resource_budget = amount
    
    def add_agent(self, agent):
        self.agents.append(agent)
        # Update department metrics when agent added
        dept = agent.department if hasattr(agent, 'department') else 'unknown'
        if dept not in self.department_metrics:
            self.department_metrics[dept] = {"agents": 0, "tasks": 0, "status": "active"}
        self.department_metrics[dept]["agents"] += 1
    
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
        
        return {
            "vision": self.company_vision,
            "budget": self.resource_budget,
            "strategy": strategy,
            "agent_results": results,
            "department_coverage": coverage,
            "total_agent_results": len(results)
        }
    
    def get_administration_report(self):
        """Generate comprehensive administration report"""
        total_tasks = len(self.administration_history)
        department_stats = {}
        
        for entry in self.administration_history:
            dept = entry.get("agent", "unknown")
            if dept not in department_stats:
                department_stats[dept] = {"tasks": 0, "statuses": []}
            department_stats[dept]["tasks"] += 1
            if "status" in entry.get("result", {}):
                department_stats[dept]["statuses"].append(entry["result"]["status"])
        
        return {
            "total_administrations": total_tasks,
            "department_stats": department_stats,
            "budget_allocated": self.resource_budget,
            "company_vision": self.company_vision,
            "agent_count": len(self.agents)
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