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
    
    # Base enterprise agents
    base_agents = [
        EnterpriseAgent("DataAgent", "data processing", "analysis"),
        EnterpriseAgent("OperationsAgent", "operational efficiency", "operations"),
        EnterpriseAgent("CoordinationAgent", "task coordination", "coordination"),
        EnterpriseAgent("PerformanceAgent", "KPI tracking", "executive"),
    ]
    
    for agent in base_agents:
        main_agent.add_agent(agent)
    
    # Add Colombia market analyst
    colombia_agent = ColombiaMarketAgent()
    main_agent.add_agent(colombia_agent)
    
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
    analysis = psaeing_agent.analyze_operations_gaps(
        annual_plan="Plan de negocio 2024: Expansión colombiana, digitalización operativa, expansión de servicios ambientales"
    )
    
    # Administer company
    administration_results = main_agent.administer_company(
        "Implement enterprise-wide process optimization with PSAEING v5 integration"
    )
    
    # Generate board report
    board_report = psaeing_agent.generate_board_report(
        annual_plan="Plan de negocio 2024: Expansión colombiana, digitalización operativa, expansión de servicios ambientales",
        current_metrics=analysis["platform_metrics"]
    )
    
    # Generate administration summary
    admin_summary = main_agent.get_administration_report()
    
    print("=" * 70)
    print("ENTERPRISE INTELLIGENCE DASHBOARD - PSAEING v5 INTEGRATION")
    print("=" * 70)
    
    # Section 1: Company Administration
    print(f"\n[1] COMPANY ADMINISTRATION")
    print(f"-" * 70)
    print(f"  Vision: {admin_summary['company_vision']}")
    print(f"  Budget Allocated: ${admin_summary['budget_allocated']:,}")
    print(f"  Total Administrations: {admin_summary['total_administrations']}")
    print(f"  Total Agents Coordinated: {admin_summary['agent_count']}")
    
    # Section 2: Department Coverage
    print(f"\n[2] DEPARTMENT COVERAGE VALIDATION")
    print(f"-" * 70)
    coverage = administration_results["department_coverage"]
    print(f"  Coverage Status: {coverage['coverage_ok'] and 'OK - Full Coverage' or 'ALERT - Review Required'}")
    print(f"  Configured Departments: {len(coverage['configured'])}")
    print(f"  Agents Mapped: {len(coverage['agent_mappings'])}")
    if coverage['missing_departments']:
        print(f"  Missing Departments: {', '.join(coverage['missing_departments'])}")
    if coverage['extra_agents']:
        print(f"  Extra Agents: {', '.join(coverage['extra_agents'])}")
    
    # Department metrics
    dept_stats = admin_summary['department_stats']
    if dept_stats:
        print(f"  Department Task Distribution:")
        for dept, stats in dept_stats.items():
            print(f"    - {dept}: {stats['tasks']} tasks")
    
    # Section 3: PSAEING v5 Operations Analysis
    print(f"\n[3] PSAEING v5 OPERATIONS ANALYSIS")
    print(f"-" * 70)
    pm = analysis['platform_metrics']
    print(f"  Total Modules: {pm['total_modules']}")
    print(f"  Modules Identified: {pm['modules_identified']}")
    print(f"  Modules Active: {pm['modules_active']}")
    print(f"  Coverage: {pm['coverage_percentage']}%")
    print(f"  Gap Percentage: {pm['gap_percentage']}%")
    print(f"  Critical Gaps: {pm['critical_gaps']}")
    
    # Module status breakdown
    print(f"  Module Status Detail:")
    for module, status in analysis.get('module_status', {}).items():
        print(f"    - {module}: {status}")
    
    # Section 4: Operational Gaps and Recommendations
    print(f"\n[4] OPERATIONAL GAPS & RECOMMENDATIONS")
    print(f"-" * 70)
    
    print(f"  CRITICAL PRIORITIES:")
    for rec in analysis['critical_recommendations']:
        print(f"   [{rec['priority']}] {rec['area']}: {rec['recommendation']}")
    
    print(f"  HIGH IMPACT RECOMMENDATIONS:")
    for rec in analysis['high_impact_recommendations']:
        print(f"   [{rec['priority']}] {rec['area']}: {rec['recommendation']}")
    
    # Section 5: Board of Directors Report
    print(f"\n[5] BOARD OF DIRECTORS REPORT")
    print(f"-" * 70)
    br = board_report
    print(f"  Report Date: {br['report_date']}")
    print(f"  Platform: {br['platform']}")
    print(f"  Report Type: {br['report_type']}")
    print(f"  Coverage: {br['coverage_percentage']}% ({br['modules_identified']} of {br['total_operational_modules']} modules)")
    print(f"  Gap Analysis: {br['gap_percentage']}% gap detection")
    print(f"  Annual Plan: {br['annual_plan_current']}")
    
    print(f"  CRITICAL RECOMMENDATIONS FOR BOARD:")
    for rec in br['critical_recommendations']:
        print(f"   - {rec['area']}: {rec['action']} (Impact: {rec['impact']}, Effort: {rec['effort']})")
    
    print(f"  HIGH IMPACT RECOMMENDATIONS:")
    for rec in br['high_impact_recommendations']:
        print(f"   - {rec['area']}: {rec['action']} (Impact: {rec['impact']}, Effort: {rec['effort']})")
    
    # Section 6: Departmental Alignment
    print(f"\n[6] DEPARTMENTAL ALIGNMENT MAP")
    print(f"-" * 70)
    dept_align = br.get('departmental_alignment', {})
    for dept, area in dept_align.items():
        print(f"  {dept} -> {area}")
    
    # Department performance
    dept_perf = br.get('department_performance', {})
    print(f"  Department Performance:")
    for dept, perf in dept_perf.items():
        status_color = "OK" if perf['status'] == 'active' else "GAP"
        print(f"   [{status_color}] {dept}: {perf['module']} - {perf['impact']} impact")
    
    # Section 7: SAEING Business Lines
    print(f"\n[7] SAEING BUSINESS LINES")
    print(f"-" * 70)
    saeing_count = len(main_agent.agents) - 5  # minus base + colombia + psaeing
    print(f"  SAEING Business Lines Active: {saeing_count}")
    for bl_key, bl_config in SAEING_BUSINESS_LINES.items():
        print(f"  - {bl_config['name']} ({bl_config['department']})")
    
    # Section 8: Colombia Market
    print(f"\n[8) COLOMBIA MARKET INSIGHTS")
    print(f"-" * 70)
    col_report = colombia_agent.get_report()
    if col_report.get('market_analysis'):
        for sector, data in col_report['market_analysis'].items():
            print(f"  {sector}: {', '.join(data.get('key_sectors', ['N/A']))[:50]}")
    
    print(f"\n  Key Opportunities:")
    for opp in col_report.get('investment_opportunities', [])[:3]:
        print(f"   - {opp['area']}: {opp['potential']} potential, ${opp['investment']}")
    
    # Final summary
    print(f"\n" + "=" * 70)
    print("ADMINISTRACIÓN EMPRESARIAL Y REPORTE A JUNTA DIRECTIVA COMPLETADA")
    print("=" * 70)
    print(f"\nSUMMARY:")
    print(f"  • Enterprise coverage: {admin_summary['agent_count']} agents coordinated")
    print(f"  • PSAEING module coverage: {pm['coverage_percentage']}%")
    print(f"  • Critical gaps identified: {pm['critical_gaps']}")
    print(f"  • Department coverage: {'Complete' if coverage['coverage_ok'] else 'Needs Attention'}")
    print(f"  • Board recommendations: {len(br['critical_recommendations'])} critical + {len(br['high_impact_recommendations'])} high impact")
    print(f"  • Annual plan alignment: Strategic gaps addressed")

if __name__ == "__main__":
    main()