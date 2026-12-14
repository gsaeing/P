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
    
    def administer_company(self, strategy):
        results = []
        for agent in self.agents:
            result = agent.execute(strategy)
            results.append(result)
        return {
            "vision": self.company_vision,
            "budget": self.resource_budget,
            "agent_results": results
        }