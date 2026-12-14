from agents.main_agent import MainAgent
from agents.enterprise_agent import EnterpriseAgent
from agents.colombia_market_agent import ColombiaMarketAgent
from agents.saeing_business_lines import SaeingBusinessLineAgent, SAEING_BUSINESS_LINES
from utils.config_loader import ConfigLoader

def main():
    config_text = ConfigLoader().load('configs/enterprise.conf')
    
    main_agent = MainAgent()
    main_agent.set_vision("Optimize enterprise operations through intelligent agent coordination")
    main_agent.allocate_budget(1000000)
    
    agents = [
        EnterpriseAgent("DataAgent", "data processing", "analysis"),
        EnterpriseAgent("OperationsAgent", "operational efficiency", "operations"),
        EnterpriseAgent("CoordinationAgent", "task coordination", "coordination"),
        EnterpriseAgent("PerformanceAgent", "KPI tracking", "executive"),
        ColombiaMarketAgent()
    ]
    
    # Add SAEING business line agents
    for bl_key, bl_config in SAEING_BUSINESS_LINES.items():
        saeing_agent = SaeingBusinessLineAgent(
            name=bl_config["name"],
            specialization=bl_config["specialization"],
            department=bl_config["department"],
            description=bl_config["description"],
            key_services=bl_config["key_services"]
        )
        agents.append(saeing_agent)
        main_agent.add_agent(saeing_agent)
    
    administration_results = main_agent.administer_company(
        "Implement enterprise-wide process optimization"
    )
    
    # Colombia market analysis
    colombia_agent = agents[4]
    colombia_agent.analyze_colombia_market("technology")
    
    print("=" * 60)
    print("ENTERPRISE ADMINISTRATION & COLOMBIA MARKET & SAEING BUSINESS LINES")
    print("=" * 60)
    print(f"\nCompany Vision: {administration_results['vision']}")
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
    
    print(f"\n--- COLOMBIA MARKET ANALYSIS ---")
    report = colombia_agent.get_report()
    print(f"Agent: {report['agent']}")
    print(f"Sectors Analyzed: {list(report['market_analysis'].keys())}")
    print(f"\nKey Insights:")
    for insight in report['key_insights']:
        print(f"  - {insight}")
    
    print(f"\nMarket Details:")
    for sector, data in report['market_analysis'].items():
        print(f"  {sector.upper()}:")
        for key, value in data.items():
            print(f"    {key}: {value}")
    
    print(f"\n--- SAEING BUSINESS LINES ANALYSIS ---")
    print(f"Total business lines: {len(SAEING_BUSINESS_LINES)}")
    for bl_key, bl_config in SAEING_BUSINESS_LINES.items():
        dept_status = "OK" if bl_config["department"] in agent_depts else "MISSING"
        print(f"\n  [{dept_status}] {bl_config['name']}")
        print(f"    Departamento: {bl_config['department']}")
        print(f"    Especialización: {bl_config['specialization']}")
        print(f"    Servicios clave: {', '.join(bl_config['key_services'][:3])}...")
    
    print("\n" + "=" * 60)
    print("ADMINISTRACIÓN EMPRESARIAL COMPLETADA")
    print("=" * 60)

if __name__ == "__main__":
    main()