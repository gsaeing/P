class MainAgent:
    def __init__(self):
        self.name = "MainEnterpriseAgent"
        self.agents = []
        self.company_vision = ""
        self.resource_budget = 0
    
    def set_vision(self, vision):
        self.company_vision = vision
    
    def allocate_budget(self, amount):
        self.resource_budget = amount
    
    def add_agent(self, agent):
        self.agents.append(agent)
    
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
    
    def administer_company(self, strategy):
        configured_depts = self._get_configured_departments()
        agent_departments = {a.department for a in self.agents}
        
        missing_departments = set(configured_depts.keys()) - agent_departments
        if missing_departments:
            print(f"Advertencia: Departamentos sin agentes cubiertos: {missing_departments}")
        
        extra_agents = agent_departments - set(configured_depts.keys())
        if extra_agents:
            print(f"Información: Agentes en departamentos no configurados: {extra_agents}")
        
        results = []
        for agent in self.agents:
            result = agent.execute(strategy)
            results.append(result)
        
        return {
            "vision": self.company_vision,
            "budget": self.resource_budget,
            "agent_results": results,
            "configured_departments": configured_depts,
            "agent_departments": {a.department: a.name for a in self.agents}
        }