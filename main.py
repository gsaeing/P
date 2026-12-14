from agents.main_agent import MainAgent
from agents.enterprise_agent import EnterpriseAgent
from agents.colombia_market_agent import ColombiaMarketAgent
from agents.saeing_business_lines import SaeingBusinessLineAgent, SAEING_BUSINESS_LINES
from agents.psaeing_operations_agent import PSAEINGOperationsAgent
from utils.config_loader import ConfigLoader

def main():
    config_text = ConfigLoader().load('configs/enterprise.conf')
    
    main_agent = MainAgent()
    main_agent.set_vision("Optimize enterprise operations through intelligent agent coordination and PSAEING v5 platform integration")
    main_agent.allocate_budget(1000000)
    
    base_agents = [
        EnterpriseAgent("DataAgent", "data processing", "analysis"),
        EnterpriseAgent("OperationsAgent", "operational efficiency", "operations"),
        EnterpriseAgent("CoordinationAgent", "task coordination", "coordination"),
        EnterpriseAgent("PerformanceAgent", "KPI tracking", "executive"),
        ColombiaMarketAgent()
    ]
    
    # Add SAEING business line agents
    saeing_agents = []
    for bl_key, bl_config in SAEING_BUSINESS_LINES.items():
        saeing_agent = SaeingBusinessLineAgent(
            name=bl_config["name"],
            specialization=bl_config["specialization"],
            department=bl_config["department"],
            description=bl_config["description"],
            key_services=bl_config["key_services"]
        )
        saeing_agents.append(saeing_agent)
        main_agent.add_agent(saeing_agent)
    
    # Add PSAEING operations agent
    psaeing_agent = PSAEINGOperationsAgent()
    psaeing_agent.parse_platform_info(
        "Directorio CRM, Manejo Integrado de Plagas (MIP), Dashboard Visual, Ventas Mostrador TPV, Caja Menor, Costeo e Inventarios, DIAN, Nómina PILA, Analítica Financiera y HSEQ."
    )
    main_agent.add_agent(psaeing_agent)
    
    # Analyze operations gaps
    analysis = psaeing_agent.analyze_operations_gaps()
    
    # Administer company
    administration_results = main_agent.administer_company(
        "Implement enterprise-wide process optimization with PSAEING v5 integration"
    )
    
    # Generate board report
    board_report = psaeing_agent.generate_board_report(
        annual_plan="Plan de negocio 2024: Expansión colombiana, digitalización operativa, expansión de servicios ambientales",
        current_metrics=analysis["platform_metrics"]
    )
    
    print("=" * 60)
    print("ENTERPRISE ADMINISTRATION & PSAEING v5 OPERATIONS & BOARD REPORT")
    print("=" * 60)
    
    print(f"\nCompany Vision: {administration_results['vision']}")
    print(f"Initial Budget: ${administration_results['budget']:,}")
    
    print(f"\n=== DEPARTMENT COVERAGE VALIDATION ===")
    coverage = administration_results["department_coverage"]
    print(f"Configured Departments: {list(coverage['configured'].keys())}")
    print(f"Agent Mappings: {coverage['agent_mappings']}")
    print(f"Missing Departments: {coverage['missing_departments'] or 'NONE - Full Coverage'}")
    print(f"Extra Agents: {coverage['extra_agents'] or 'NONE'}")
    print(f"Coverage Status: {'OK - All Departments Covered' if coverage['coverage_ok'] else 'ALERT - Missing Departments'}")
    
    print(f"\n=== PSAEING v5 OPERATIONS ANALYSIS ===")
    print(f"Platform Modules Identified: {analysis['platform_metrics']['modules_identified']} of {analysis['platform_metrics']['total_modules']}")
    print(f"Coverage Percentage: {analysis['platform_metrics']['gap_percentage']}%")
    print(f"Gaps Detected: {analysis['platform_metrics']['gaps_detected']}")
    
    print(f"\n--- OPERATIONAL GAPS ---")
    for gap in analysis['gaps']:
        print(f"  - {gap}")
    
    print(f"\n--- RECOMMENDATIONS FOR BOARD ---")
    critical_recs = [r for r in analysis['recommendations'] if r["impact"] == "critical"]
    high_recs = [r for r in analysis['recommendations'] if r["impact"] == "high"]
    
    if critical_recs:
        print(f"\nCRITICAL PRIORITIES:")
        for rec in critical_recs:
            print(f"  [{rec['priority']}] {rec['area']}: {rec['recommendation']}")
    
    if high_recs:
        print(f"\nHIGH PRIORITIES:")
        for rec in high_recs:
            print(f"  [{rec['priority']}] {rec['area']}: {rec['recommendation']}")
    
    print(f"\n=== BOARD OF DIRECTORS REPORT ===")
    print(f"Report Date: {board_report['report_date']}")
    print(f"Platform: {board_report['platform']}")
    print(f"Operational Modules: {board_report['total_operational_modules']} total")
    print(f"Modules Identified: {board_report['modules_identified']} ({board_report['coverage_percentage']}%)")
    print(f"Gap Analysis: {board_report['gap_percentage']}% gap detection")
    print(f"Annual Plan Reference: {board_report['annual_plan_current']}")
    
    print(f"\nCRITICAL RECOMMENDATIONS:")
    for rec in board_report['critical_recommendations']:
        print(f"  - {rec['area']}: {rec['recommendation']} (Impact: {rec['impact']}, Effort: {rec['effort']})")
    
    print(f"\nHIGH IMPACT RECOMMENDATIONS:")
    for rec in board_report['high_impact_recommendations']:
        print(f"  - {rec['area']}: {rec['recommendation']} (Impact: {rec['impact']}, Effort: {rec['effort']})")
    
    print(f"\nDEPARTMENTAL ALIGNMENT:")
    for dept, area in board_report['departmental_alignment'].items():
        print(f"  {dept}: {area}")
    
    print("\n" + "=" * 60)
    print("ADMINISTRACIÓN EMPRESARIAL Y REPORTE A JUNTA DIRECTIVA COMPLETADA")
    print("=" * 60)

if __name__ == "__main__":
    main()