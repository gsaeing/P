class MainAgent:
    def __init__(self):
        self.name = "MainEnterpriseAgent"
        self.agents = []
    
    def add_agent(self, agent):
        self.agents.append(agent)
    
    def execute(self, task):
        results = []
        for agent in self.agents:
            result = agent.execute(task)
            results.append(result)
        return results