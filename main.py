from agents.main_agent import MainAgent
from agents.enterprise_agent import EnterpriseAgent
from utils.config_loader import ConfigLoader

def main():
    config_text = ConfigLoader().load('configs/enterprise.conf')
    
    main_agent = MainAgent()
    main_agent.set_vision("Optimize enterprise operations through intelligent agent coordination")
    main_agent.allocate_budget(1000000)
    
    all_configured_depts = {
        "executive": "Executive Leadership",
        "operations": "Operations Management", 
        "analysis": "Data Analysis",
        "coordination": "Task Coordination"
    }
    
    agents = [
        EnterpriseAgent("DataAgent", "data processing", "analysis"),
        EnterpriseAgent("OperationsAgent", "operational efficiency", "operations"),
        EnterpriseAgent("CoordinationAgent", "task coordination", "coordination"),
        EnterpriseAgent("PerformanceAgent", "KPI tracking", "executive")
    ]
    
    for agent in agents:
        main_agent.add_agent(agent)
    
    administration_results = main_agent.administer_company(
        "Implement enterprise-wide process optimization"
    )
    
    print("=" * 60)
    print("ENTERPRISE ADMINISTRATION REPORT")
    print("=" * 60)
    print(f"Company Vision: {administration_results['vision']}")
    print(f"Initial Budget: ${administration_results['budget']:,}")
    print(f"\nDepartment Coverage Check:")
    configured = administration_results['configured_departments']
    agent_depts = administration_results['agent_departments']
    for dept_name in configured:
        agent_name = agent_depts.get(dept_name, "NO AGENT ASSIGNED")
        status = "OK" if agent_name != "NO AGENT ASSIGNED" else "MISSING"
        print(f"  [{status}] {dept_name}: {configured[dept_name]} -> {agent_name}")
    
    print(f"\nAgent Coordination Results:")
    for result in administration_results['agent_results']:
        print(f"  - {result['agent']} ({result['department']}): {result['task']} - {result['specialization']}")
    
    print("\nDepartment Metrics:")
    for agent in agents:
        metrics = agent.metrics
        for key, value in metrics.items():
            print(f"  {agent.name} - {key}: {value}")
    
    print("\n" + "=" * 60)
    print("ADMINISTRACIÓN EMPRESARIAL COMPLETADA")
    print("=" * 60)

if __name__ == "__main__":
    main()