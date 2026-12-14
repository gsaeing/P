from agents.main_agent import MainAgent
from agents.enterprise_agent import EnterpriseAgent
from utils.config_loader import ConfigLoader

def main():
    config = ConfigLoader().load('configs/enterprise.conf')
    main_agent = MainAgent()
    
    agents = [
        EnterpriseAgent("DataAgent", "data processing"),
        EnterpriseAgent("AnalysisAgent", "analytical tasks"),
        EnterpriseAgent("CoordinationAgent", "task coordination")
    ]
    
    for agent in agents:
        main_agent.add_agent(agent)
    
    task = "enterprise multi-agent coordination"
    results = main_agent.execute(task)
    
    for result in results:
        print(result)

if __name__ == "__main__":
    main()