import fs from 'node:fs';
import path from 'node:path';

export const SAEING_BUSINESS_LINES = {
  concesion_integral: {
    name: 'Concesión Integral - Vertimiento Cero',
    specialization: 'PTAR BOT y recirculación de agua',
    department: 'operations',
    description: 'Tratamiento y recirculación de aguas residuales con modelo BOT inversión cero y sustancias biodegradables.',
    key_services: ['PTAR BOT', 'recirculación 80%', 'sustancias biodegradables']
  },
  licencias_permisos: {
    name: 'Licencias y Permisos',
    specialization: 'Gestión normativa ambiental',
    department: 'compliance',
    description: 'Gestión integral de licencias ambientales RAEE, PGIRASA y desintegración vehicular VFVU.',
    key_services: ['Licencia RAEE', 'PGIRASA', 'Desintegración VFVU']
  },
  auditorias_sst: {
    name: 'Auditorías Ambientales y SST',
    specialization: 'Cumplimiento ambiental y seguridad laboral',
    department: 'compliance',
    description: 'Auditorías ambientales, implementación SG-SST y control normativo DIAN/INVIMA/CAR.',
    key_services: ['Auditoría ambiental', 'SG-SST']
  },
  energias_alternativas: {
    name: 'Energías Alternativas',
    specialization: 'Eficiencia y auditoría energética',
    department: 'operations',
    description: 'Diagnóstico, auditoría energética e implementación de sistemas de eficiencia energética.',
    key_services: ['Auditoría energética', 'Eficiencia energética']
  },
  saeing_hogar_iot: {
    name: 'SAEING Hogar IoT',
    specialization: 'Telemetría y control inteligente',
    department: 'technology',
    description: 'Monitoreo remoto y control IoT para manejo integrado de plagas en propiedad horizontal.',
    key_services: ['Monitoreo remoto', 'Control IoT']
  }
};

export function loadEnterpriseConfig(configPath = path.join(process.cwd(), 'configs', 'enterprise.conf')) {
  const departments = {};
  let raw = '';
  try {
    raw = fs.readFileSync(configPath, 'utf-8');
    let inDepartments = false;
    for (const rawLine of raw.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (line === '[departments]') {
        inDepartments = true;
        continue;
      }
      if (line.startsWith('[') && line.endsWith(']')) {
        inDepartments = false;
        continue;
      }
      if (inDepartments && line.includes('=')) {
        const [k, ...rest] = line.split('=');
        departments[k.trim()] = rest.join('=').trim().replace(/^"|"$/g, '');
      }
    }
  } catch {
    departments.executive = 'Executive Leadership';
    departments.operations = 'Operations Management';
    departments.analysis = 'Data Analysis';
    departments.coordination = 'Task Coordination';
  }
  return { raw, departments };
}

export class EnterpriseAgent {
  constructor(name, specialization, department, capabilities = []) {
    this.name = name;
    this.specialization = specialization;
    this.department = department;
    this.capabilities = capabilities;
    this.performance_metrics = {
      tasks_completed: 0,
      success_rate: 0.0,
      average_execution_time: 0.0,
      last_activity: null
    };
    this.task_history = [];
    this.status = 'idle';
  }

  execute(task) {
    this.status = 'working';
    const execution_result = {
      agent: this.name,
      department: this.department,
      task,
      specialization: this.specialization,
      status: 'completed',
      capabilities_used: this.capabilities.filter((cap) => task.toLowerCase().includes(cap.toLowerCase()))
    };
    this.performance_metrics.tasks_completed += 1;
    this.performance_metrics.last_activity = task ? task.slice(0, 50) : null;
    this.task_history.push({
      task,
      result: execution_result,
      timestamp: this.task_history.length + 1
    });
    const total = this.performance_metrics.tasks_completed;
    const completed = this.task_history.filter((t) => t.result.status === 'completed').length;
    this.performance_metrics.success_rate = total > 0 ? Number((completed / total).toFixed(2)) : 0.0;
    this.status = 'idle';
    return execution_result;
  }
}

export class SaeingBusinessLineAgent {
  constructor({ name, specialization, department, description, key_services }) {
    this.name = name;
    this.specialization = specialization;
    this.department = department;
    this.description = description;
    this.key_services = key_services;
    this.metrics = {
      services_offered: key_services.length,
      department_coverage: department,
      specialization_depth: specialization,
      active_projects: 0,
      client_satisfaction: 0.0,
      revenue_generated: 0.0
    };
    this.project_history = [];
    this.status = 'ready';
  }

  execute(task) {
    this.status = 'working';
    const applicable_services = this.key_services.filter((svc) =>
      svc.toLowerCase().split(/\s+/).some((kw) => task.toLowerCase().includes(kw))
    );
    const result = {
      agent: this.name,
      business_line: this.name,
      department: this.department,
      task,
      specialization: this.specialization,
      status: 'completed',
      applicable_services,
      services_count: applicable_services.length
    };
    this.metrics.active_projects = Math.min(this.metrics.active_projects + 1, 50);
    this.project_history.push({ task, result, timestamp: this.project_history.length + 1 });
    this.status = 'idle';
    return result;
  }
}

export class FinancialPlanningAgent {
  constructor() {
    this.name = 'FinancialPlanningAgent';
    this.budget_allocations = {};
    this.revenue_streams = {};
    this.profitability_metrics = {};
    this.cash_flow_projections = [];
    this.investment_portfolio = [];
    this.status = 'initialized';
  }

  allocateBudget(department, amount, purpose = 'operations', priority = 'medium') {
    this.budget_allocations[department] = (this.budget_allocations[department] || 0) + amount;
    return {
      department,
      amount,
      cumulative: this.budget_allocations[department],
      purpose,
      priority,
      timestamp: new Date().toISOString()
    };
  }

  addRevenueStream(name, source, monthly_projection, stability_rating = 'medium') {
    this.revenue_streams[name] = {
      source,
      monthly_projection,
      stability_rating,
      created_at: new Date().toISOString()
    };
    return this.revenue_streams[name];
  }

  calculateProfitability(revenue, costs, category = 'general') {
    const gross_profit = revenue - costs;
    const profit_margin = revenue > 0 ? Number(((gross_profit / revenue) * 100).toFixed(2)) : 0;
    const metrics = {
      revenue,
      costs,
      gross_profit,
      profit_margin,
      category,
      calculation_date: new Date().toISOString()
    };
    this.profitability_metrics[category] = metrics;
    return metrics;
  }

  projectCashFlow(months = 12, monthlyRevenue = null, monthlyExpenses = null) {
    const rev =
      monthlyRevenue ??
      Object.values(this.revenue_streams).reduce((acc, rs) => acc + rs.monthly_projection, 0);
    const exp =
      monthlyExpenses ??
      Object.values(this.budget_allocations).reduce((acc, amt) => acc + amt, 0) / 12;

    const projections = [];
    let cumulative_cash = 0;
    for (let month = 1; month <= months; month++) {
      const proj_revenue = rev * (1 + 0.02 * month);
      const proj_expenses = exp * (1 + 0.01 * month);
      const proj_cash_flow = proj_revenue - proj_expenses;
      cumulative_cash += proj_cash_flow;
      projections.push({
        month,
        projected_revenue: Number(proj_revenue.toFixed(2)),
        projected_expenses: Number(proj_expenses.toFixed(2)),
        projected_cash_flow: Number(proj_cash_flow.toFixed(2)),
        cumulative_cash: Number(cumulative_cash.toFixed(2))
      });
    }
    this.cash_flow_projections = projections;
    return projections;
  }

  getFinancialSummary() {
    const total_budget = Object.values(this.budget_allocations).reduce((a, b) => a + b, 0);
    const total_projected_revenue = Object.values(this.revenue_streams).reduce(
      (a, rs) => a + rs.monthly_projection,
      0
    );
    let total_profit = 0;
    let total_costs = 0;
    for (const m of Object.values(this.profitability_metrics)) {
      total_profit += m.gross_profit;
      total_costs += m.costs;
    }
    const overall_margin =
      total_profit + total_costs > 0
        ? Number(((total_profit / (total_profit + total_costs)) * 100).toFixed(2))
        : 38;

    return {
      agent_name: this.name,
      total_budget_allocated: Number(total_budget.toFixed(2)),
      total_monthly_revenue_projected: Number(total_projected_revenue.toFixed(2)),
      total_profit_generated: Number(total_profit.toFixed(2)),
      overall_profit_margin: overall_margin,
      number_of_revenue_streams: Object.keys(this.revenue_streams).length,
      number_of_budget_allocations: Object.keys(this.budget_allocations).length,
      number_of_investments: this.investment_portfolio.length,
      cash_flow_projections_available: this.cash_flow_projections.length,
      status: this.status
    };
  }
}

export class RiskManagementAgent {
  constructor() {
    this.name = 'RiskManagementAgent';
    this.identified_risks = [];
    this.mitigation_plans = {};
    this.country = 'Colombia';
    this.status = 'initialized';
  }

  identifyFinancialRisks(budget_amount, revenue_projections, market_volatility = 'medium') {
    const risks = [];
    if (budget_amount > revenue_projections * 1.5) {
      risks.push({
        risk_id: `FIN-${String(this.identified_risks.length + 1).padStart(3, '0')}`,
        category: 'financial',
        name: 'Over-budget Risk',
        description: `Budget allocation ($${budget_amount.toLocaleString()}) exceeds 150% of projected monthly revenue ($${revenue_projections.toLocaleString()})`,
        severity: 'high',
        probability: 'medium',
        impact: 'critical',
        affected_areas: ['budget_management', 'cash_flow'],
        mitigation_required: true
      });
    }
    if (['high', 'very_high'].includes(market_volatility)) {
      risks.push({
        risk_id: `FIN-${String(this.identified_risks.length + 2).padStart(3, '0')}`,
        category: 'financial',
        name: 'Market Volatility Risk',
        description: `Market volatility (${market_volatility}) may affect service demand`,
        severity: 'high',
        probability: 'high',
        impact: 'high',
        affected_areas: ['revenue_streams', 'pricing_strategy'],
        mitigation_required: true
      });
    }
    const debtRatio = revenue_projections === 0 ? 1.0 : Math.min(budget_amount / revenue_projections, 1.0);
    if (debtRatio > 0.6) {
      risks.push({
        risk_id: `FIN-${String(this.identified_risks.length + 3).padStart(3, '0')}`,
        category: 'financial',
        name: 'Excessive Debt Risk',
        description: 'Debt-to-revenue ratio exceeds recommended 60% threshold',
        severity: 'critical',
        probability: 'medium',
        impact: 'critical',
        affected_areas: ['debt_management', 'financial_stability'],
        mitigation_required: true
      });
    }
    this.identified_risks.push(...risks);
    return risks;
  }

  identifyOperationalRisks() {
    const risks = [
      {
        risk_id: `OP-${String(this.identified_risks.length + 1).padStart(3, '0')}`,
        category: 'operational',
        name: 'Single Point of Failure',
        description: 'Critical operations dependent on limited number of agents or personnel',
        severity: 'high',
        probability: 'medium',
        impact: 'high',
        affected_areas: ['operational_continuity', 'service_delivery'],
        mitigation_required: true
      }
    ];
    this.identified_risks.push(...risks);
    return risks;
  }

  identifyRegulatoryRisks(sector = 'environmental') {
    const risks = [];
    if (sector === 'environmental' || sector === 'services') {
      risks.push(
        {
          risk_id: `REG-${String(this.identified_risks.length + 1).padStart(3, '0')}`,
          category: 'regulatory',
          name: 'Regulatory Change Risk',
          description: 'Potential changes in environmental regulations could affect BOT/concession models',
          severity: 'medium',
          probability: 'medium',
          impact: 'high',
          affected_areas: ['compliance', 'service_design', 'pricing'],
          mitigation_required: true
        },
        {
          risk_id: `REG-${String(this.identified_risks.length + 2).padStart(3, '0')}`,
          category: 'regulatory',
          name: 'Compliance Non-compliance',
          description: 'Risk of failing to meet DIAN, INVIMA, or environmental authority requirements',
          severity: 'critical',
          probability: 'low',
          impact: 'critical',
          affected_areas: ['legal', 'compliance', 'reputation'],
          mitigation_required: true
        }
      );
    }
    this.identified_risks.push(...risks);
    return risks;
  }

  createMitigationPlan(risk_id, mitigation_strategies, responsible_party, timeline_days) {
    const plan = {
      risk_id,
      mitigation_strategies,
      responsible_party,
      timeline_days,
      created_at: new Date().toISOString(),
      status: 'planned',
      progress: 0
    };
    this.mitigation_plans[risk_id] = plan;
    return plan;
  }

  getRiskDashboard() {
    const severity_distribution = {};
    const category_distribution = {};
    for (const r of this.identified_risks) {
      severity_distribution[r.severity] = (severity_distribution[r.severity] || 0) + 1;
      category_distribution[r.category] = (category_distribution[r.category] || 0) + 1;
    }
    return {
      agent_name: this.name,
      total_identified_risks: this.identified_risks.length,
      critical_risks: this.identified_risks.filter((r) => r.severity === 'critical').length,
      high_risks: this.identified_risks.filter((r) => r.severity === 'high').length,
      severity_distribution,
      category_distribution,
      mitigation_plans_active: Object.keys(this.mitigation_plans).length,
      risk_dashboard_date: new Date().toISOString().slice(0, 10),
      country: this.country,
      status: this.status
    };
  }
}

export class GrowthStrategyAgent {
  constructor() {
    this.name = 'GrowthStrategyAgent';
    this.expansion_plans = [];
    this.market_entries = [];
    this.partnership_opportunities = [];
    this.market_focus = 'colombia';
    this.status = 'initialized';
  }

  planGeographicExpansion(target_cities, current_coverage_cities, budget_available, priority_sectors = []) {
    const new_markets = target_cities.filter((c) => !current_coverage_cities.includes(c));
    const phase1Budget = budget_available * 0.2;
    const rem1 = budget_available - phase1Budget;
    const phase2Budget = rem1 * 0.3;
    const phase3Budget = (rem1 - phase2Budget) * 0.5;
    const plan = {
      plan_id: this.expansion_plans.length + 1,
      target_cities,
      current_coverage: current_coverage_cities,
      new_markets,
      budget_available,
      priority_sectors,
      phases: [
        { phase: 1, action: 'Market research, feasibility study, local partnerships', budget_allocated: phase1Budget, timeline: '3-6 months', target_cities: new_markets.slice(0, 1) },
        { phase: 2, action: 'Service implementation, team recruitment, marketing launch', budget_allocated: phase2Budget, timeline: '6-12 months', target_cities: new_markets.slice(1, 2) },
        { phase: 3, action: 'Consolidation, optimization, expansion to remaining cities', budget_allocated: phase3Budget, timeline: '12-24 months', target_cities: new_markets.slice(2) }
      ],
      created_at: new Date().toISOString()
    };
    this.expansion_plans.push(plan);
    return plan;
  }

  planMarketEntry(target_segment, value_proposition, entry_barriers, mitigation_strategies, budget_required) {
    const baseProb = 0.7 - entry_barriers.length * 0.05 + Math.min(mitigation_strategies.length * 0.05, 0.15);
    const entry = {
      entry_id: this.market_entries.length + 1,
      target_segment,
      value_proposition,
      entry_barriers,
      mitigation_strategies,
      budget_required,
      timeline_estimate: 36,
      success_probability: Math.max(0.1, Math.min(0.95, Number(baseProb.toFixed(2)))),
      created_at: new Date().toISOString()
    };
    this.market_entries.push(entry);
    return entry;
  }

  planPartnership(partner_type, partner_name, benefits, investment_required, expected_roi) {
    const partnership = {
      partnership_id: this.partnership_opportunities.length + 1,
      partner_type,
      partner_name,
      benefits,
      investment_required,
      expected_roi,
      timeline: expected_roi > 0.25 ? '6-12 months' : '12-18 months',
      status: 'negotiation',
      created_at: new Date().toISOString()
    };
    this.partnership_opportunities.push(partnership);
    return partnership;
  }

  evaluateGrowthOpportunity(opportunity_name, market_size, market_growth_rate, current_market_share, potential_share, investment_required, time_to_profitability) {
    const marketAttractiveness = Math.min(50, (market_size / 10000000) * 5 + market_growth_rate * 10);
    const sharePotential = Math.min(30, potential_share * 100);
    const investmentEfficiency = Math.max(0, 20 - (investment_required / 100000) * 2);
    const score = Number(Math.min(100, marketAttractiveness + sharePotential + investmentEfficiency).toFixed(2));
    return {
      opportunity_name,
      market_size,
      market_growth_rate,
      current_market_share,
      potential_market_share: potential_share,
      investment_required,
      time_to_profitability_months: time_to_profitability,
      addressable_market: market_size * potential_share,
      annual_revenue_potential: market_size * potential_share * 0.1,
      evaluation_score: score,
      recommendation: score >= 80 ? 'HIGHLY_RECOMMENDED' : score >= 60 ? 'RECOMMENDED' : 'CONDITIONAL'
    };
  }

  getGrowthDashboard() {
    let total_potential_revenue = 0;
    for (const plan of this.expansion_plans) {
      for (const phase of plan.phases || []) {
        if (phase.budget_allocated) total_potential_revenue += (plan.budget_available || 0) * 0.3;
      }
    }
    return {
      agent_name: this.name,
      expansion_plans_developed: this.expansion_plans.length,
      market_entries_planned: this.market_entries.length,
      partnership_opportunities: this.partnership_opportunities.length,
      total_potential_revenue: Number(total_potential_revenue.toFixed(2)),
      focus_market: this.market_focus,
      status: this.status
    };
  }
}

export class InnovationAgent {
  constructor() {
    this.name = 'InnovationAgent';
    this.rd_projects = [];
    this.new_services = [];
    this.technology_trends = [];
    this.innovation_metrics = {};
    this.status = 'initialized';
  }

  startRdProject(project_name, objective, focus_area, budget, timeline_months, team_members = [], kpis = []) {
    const project = {
      project_id: this.rd_projects.length + 1,
      name: project_name,
      objective,
      focus_area,
      budget,
      timeline_months,
      team_members,
      kpis,
      status: 'planning',
      progress: 0,
      milestones: [
        { month: 1, name: 'Fase de investigación', deliverable: 'Informe preliminar' },
        { month: 3, name: 'Desarrollo iterativo', deliverable: 'Versión beta' },
        { month: timeline_months, name: 'Proyecto completado', deliverable: 'Entregable final' }
      ]
    };
    this.rd_projects.push(project);
    return project;
  }

  launchNewService(service_name, description, target_market, pricing_model, development_cost, expected_monthly_revenue, competitive_advantages = []) {
    const service = {
      service_id: this.new_services.length + 1,
      name: service_name,
      description,
      target_market,
      pricing_model,
      development_cost,
      expected_monthly_revenue,
      competitive_advantages,
      status: 'planned',
      projected_roi: development_cost > 0 ? Number((((expected_monthly_revenue * 12) / development_cost) * 100).toFixed(2)) : 0,
      break_even_month: expected_monthly_revenue > 0 ? Number((development_cost / expected_monthly_revenue).toFixed(1)) : null
    };
    this.new_services.push(service);
    return service;
  }

  trackTechnologyTrend(technology, trend_description, adoption_rate, industry_impact, relevance_to_company = true) {
    const trend = { technology, trend_description, adoption_rate, industry_impact, relevance_to_company };
    this.technology_trends.push(trend);
    return trend;
  }

  evaluateInnovationMetrics() {
    const total_projects = this.rd_projects.length;
    const completed_projects = this.rd_projects.filter((p) => ['completed', 'launched'].includes(p.status)).length;
    const total_services = this.new_services.length;
    const rev_services = this.new_services.filter((s) => (s.projected_roi || 0) > 0).length;
    const avg_roi = total_services > 0 ? this.new_services.reduce((a, s) => a + (s.projected_roi || 0), 0) / total_services : 0;
    const avg_adoption =
      this.technology_trends.length > 0
        ? this.technology_trends.reduce((a, t) => a + t.adoption_rate, 0) / this.technology_trends.length
        : 0;

    const projectEff = Math.min(40, (completed_projects / Math.max(1, total_projects)) * 40);
    const serviceEff = Math.min(30, (rev_services / Math.max(1, total_services)) * 30);
    const roiEff = Math.min(20, avg_roi / 5);
    const adoptEff = Math.min(10, avg_adoption * 10);
    const score = Number(Math.min(100, projectEff + serviceEff + roiEff + adoptEff).toFixed(2));

    this.innovation_metrics = {
      total_rd_projects: total_projects,
      total_new_services: total_services,
      innovation_efficiency_score: score,
      technology_trends_tracked: this.technology_trends.length
    };
    return this.innovation_metrics;
  }

  getInnovationDashboard() {
    this.evaluateInnovationMetrics();
    return {
      agent_name: this.name,
      rd_projects_active: this.rd_projects.filter((p) => ['planning', 'active'].includes(p.status)).length,
      new_services_live: this.new_services.filter((s) => s.status === 'live').length,
      new_services_planned: this.new_services.filter((s) => ['planned', 'launching'].includes(s.status)).length,
      technology_trends_monitored: this.technology_trends.length,
      innovation_efficiency_score: this.innovation_metrics.innovation_efficiency_score || 0
    };
  }
}

export class PerformanceMetricsAgent {
  constructor() {
    this.name = 'PerformanceMetricsAgent';
    this.kpi_definitions = {};
    this.kpi_readings = {};
    this.status = 'initialized';
  }

  defineKpi(kpi_name, kpi_type, target_value, measurement_unit, frequency, department, description = '') {
    this.kpi_definitions[kpi_name] = {
      kpi_id: Object.keys(this.kpi_definitions).length + 1,
      kpi_name,
      kpi_type,
      target_value,
      measurement_unit,
      frequency,
      department,
      description
    };
    this.kpi_readings[kpi_name] = this.kpi_readings[kpi_name] || [];
    return this.kpi_definitions[kpi_name];
  }

  recordKpiReading(kpi_name, value, notes = '') {
    if (!this.kpi_definitions[kpi_name]) return { error: `KPI ${kpi_name} not defined` };
    const reading = {
      reading_id: this.kpi_readings[kpi_name].length + 1,
      kpi_name,
      value,
      notes,
      reading_date: new Date().toISOString().slice(0, 10)
    };
    this.kpi_readings[kpi_name].push(reading);
    return reading;
  }

  getPerformanceDashboard() {
    const performances = [];
    let finCount = 0;
    let opCount = 0;
    let custCount = 0;

    for (const [name, def] of Object.entries(this.kpi_definitions)) {
      const readings = this.kpi_readings[name] || [];
      if (readings.length === 0) continue;
      const latest = readings[readings.length - 1];
      const pct = def.target_value > 0 ? Number(((latest.value / def.target_value) * 100).toFixed(2)) : 0;
      performances.push(pct);
      if (def.kpi_type === 'financial') finCount++;
      if (def.kpi_type === 'operational') opCount++;
      if (def.kpi_type === 'customer') custCount++;
    }

    const overall = performances.length
      ? Number((performances.reduce((a, b) => a + b, 0) / performances.length).toFixed(2))
      : 0;

    return {
      agent_name: this.name,
      overall_performance_score: overall,
      total_kpis_tracked: performances.length,
      kpis_excellent: performances.filter((p) => p >= 90).length,
      kpis_good: performances.filter((p) => p >= 70 && p < 90).length,
      kpis_needs_improvement: performances.filter((p) => p >= 50 && p < 70).length,
      kpis_poor: performances.filter((p) => p < 50).length,
      financial_kpis_count: finCount,
      operational_kpis_count: opCount,
      customer_kpis_count: custCount
    };
  }
}

export class PSAEINGOperationsAgent {
  constructor() {
    this.name = 'PSAEINGOperationsAgent';
    this.operations_data = {};
    this.module_status = {};
    this.platform_metrics = {};
    this.recommendations = [];
  }

  parsePlatformInfo(meta_description) {
    const sectors = {
      CRM: 'Customer Relationship Management',
      MIP: 'Manejo Integrado de Plagas',
      'Dashboard Visual': 'Visual Dashboard',
      'Ventas Mostrador TPV': 'POS Sales',
      'Caja Menor': 'Cash Management',
      'Costeo e Inventarios': 'Costing & Inventory',
      DIAN: 'Colombian Tax Authority compliance',
      'Nómina PILA': 'Social Security Payroll',
      'Analítica Financiera': 'Financial Analytics',
      HSEQ: 'Health, Safety, Environment, Quality'
    };

    this.operations_data = {};
    this.module_status = {};

    if (meta_description) {
      const items = meta_description.split(', ');
      for (const item of items) {
        let matched = false;
        for (const [key, value] of Object.entries(sectors)) {
          if (item.toUpperCase().includes(key.toUpperCase())) {
            this.operations_data[key] = value;
            this.module_status[key] = key === 'MIP' || key === 'Caja Menor' || key === 'Nómina PILA' ? 'active' : 'identified';
            matched = true;
            break;
          }
        }
        if (!matched) {
          for (const key of Object.keys(sectors)) {
            if (item.toLowerCase().includes(key.toLowerCase())) {
              this.operations_data[key] = `Detected: ${item}`;
              this.module_status[key] = 'identified';
              break;
            }
          }
        }
      }
    }
    return this.operations_data;
  }

  getDashboardModules() {
    return {
      CRM: { name: 'Customer Relationship Management', status: 'identified', critical: true },
      MIP: { name: 'Manejo Integrado de Plagas', status: 'active', critical: true },
      'Dashboard Visual': { name: 'Visual Dashboard', status: 'gap', critical: true },
      'Ventas Mostrador TPV': { name: 'POS Sales', status: 'gap', critical: true },
      'Caja Menor': { name: 'Cash Management', status: 'active', critical: false },
      'Costeo e Inventarios': { name: 'Costing & Inventory', status: 'gap', critical: true },
      DIAN: { name: 'DIAN Compliance', status: 'gap', critical: true },
      'Nómina PILA': { name: 'Payroll PILA', status: 'active', critical: false },
      'Analítica Financiera': { name: 'Financial Analytics', status: 'gap', critical: true },
      HSEQ: { name: 'HSEQ', status: 'gap', critical: true }
    };
  }
}

export class WhatsAppBotMarketingAgent {
  constructor(phone_number = '573008587973', name = 'SAEINGWhatsAppBot') {
    this.phone_number = phone_number;
    this.name = name;
    this.campaigns = [];
    this.subscribers = {};
    this.campaign_counter = 0;
  }

  createCampaign(name, target_segment, messages) {
    this.campaign_counter += 1;
    const campaign = {
      id: this.campaign_counter,
      name,
      target_segment,
      messages,
      status: 'draft',
      sent_count: 0,
      success_count: 0
    };
    this.campaigns.push(campaign);
    return campaign;
  }

  sendCampaign(campaign_id) {
    const campaign = this.campaigns.find((c) => c.id === campaign_id);
    if (!campaign) return { error: 'Campaign not found' };
    campaign.status = 'completed';
    return {
      campaign_id,
      campaign_name: campaign.name,
      messages_sent: Object.keys(this.subscribers).length * campaign.messages.length,
      successes: Object.keys(this.subscribers).length * campaign.messages.length
    };
  }

  getSystemStatus() {
    return {
      name: this.name,
      phone_number: this.phone_number,
      total_subscribers: Object.keys(this.subscribers).length,
      active_campaigns: this.campaigns.filter((c) => c.status === 'active').length,
      total_campaigns: this.campaigns.length
    };
  }
}

export class MainAgent {
  constructor() {
    this.name = 'MainEnterpriseAgent';
    this.agents = [];
    this.company_vision = '';
    this.resource_budget = 0;
    this.department_metrics = {};
    this.financial_planning = new FinancialPlanningAgent();
    this.risk_management = new RiskManagementAgent();
    this.growth_strategy = new GrowthStrategyAgent();
    this.innovation = new InnovationAgent();
    this.performance_metrics = new PerformanceMetricsAgent();
  }

  setVision(vision) {
    this.company_vision = vision;
  }

  allocateBudget(amount) {
    this.resource_budget = amount;
    this.financial_planning.allocateBudget('main_budget', amount, 'overall_operations', 'high');
  }

  addAgent(agent) {
    this.agents.push(agent);
    const dept = agent.department || 'operations';
    if (!this.department_metrics[dept]) {
      this.department_metrics[dept] = { agents: 0, tasks: 0, status: 'active' };
    }
    this.department_metrics[dept].agents += 1;
  }

  administerCompany(strategy) {
    const agent_results = this.agents.map((a) => (typeof a.execute === 'function' ? a.execute(strategy) : { agent: a.name, status: 'ready' }));
    return {
      vision: this.company_vision,
      budget: this.resource_budget,
      strategy,
      agent_results,
      financial_summary: this.financial_planning.getFinancialSummary(),
      risk_dashboard: this.risk_management.getRiskDashboard(),
      growth_dashboard: this.growth_strategy.getGrowthDashboard(),
      innovation_dashboard: this.innovation.getInnovationDashboard(),
      performance_dashboard: this.performance_metrics.getPerformanceDashboard(),
      total_agent_results: agent_results.length
    };
  }

  getCompanySustainabilityReport() {
    return {
      company_vision: this.company_vision,
      financial_health: this.financial_planning.getFinancialSummary(),
      risk_assessment: this.risk_management.getRiskDashboard(),
      growth_trajectory: this.growth_strategy.getGrowthDashboard(),
      innovation_status: this.innovation.getInnovationDashboard(),
      performance_metrics: this.performance_metrics.getPerformanceDashboard(),
      total_agents: this.agents.length,
      report_generated: new Date().toISOString()
    };
  }
}

export function buildMultiAgentSystem() {
  const { departments } = loadEnterpriseConfig();
  const mainAgent = new MainAgent();
  mainAgent.setVision(
    'Ensure enterprise evolution and economic sustainability through intelligent coordination and data-driven decision making'
  );
  mainAgent.allocateBudget(1000000);

  const baseAgents = [
    new EnterpriseAgent('DataAgent', 'data processing', 'analysis'),
    new EnterpriseAgent('OperationsAgent', 'operational efficiency', 'operations'),
    new EnterpriseAgent('CoordinationAgent', 'task coordination', 'coordination'),
    new EnterpriseAgent('PerformanceAgent', 'KPI tracking', 'executive')
  ];
  for (const agent of baseAgents) mainAgent.addAgent(agent);

  for (const blConfig of Object.values(SAEING_BUSINESS_LINES)) {
    mainAgent.addAgent(new SaeingBusinessLineAgent(blConfig));
  }

  const psaeingAgent = new PSAEINGOperationsAgent();
  psaeingAgent.parsePlatformInfo(
    'Directorio CRM, Manejo Integrado de Plagas (MIP), Dashboard Visual, Ventas Mostrador TPV, Caja Menor, Costeo e Inventarios, DIAN, Nómina PILA, Analítica Financiera y HSEQ.'
  );
  mainAgent.addAgent(psaeingAgent);

  const whatsappBot = new WhatsAppBotMarketingAgent(
    process.env.WHATSAPP_PHONE || '573008587973',
    'SAEINGWhatsAppBot'
  );
  mainAgent.addAgent(whatsappBot);

  // Financial Planning
  mainAgent.financial_planning.allocateBudget('operations', 400000, 'PTAR services', 'high');
  mainAgent.financial_planning.allocateBudget('maintenance', 200000, 'Recurring maintenance and operations', 'high');
  mainAgent.financial_planning.allocateBudget('expansion', 150000, 'Geographic expansion', 'medium');
  mainAgent.financial_planning.allocateBudget('innovation', 100000, 'R&D and new services', 'medium');
  mainAgent.financial_planning.allocateBudget('marketing', 100000, 'Marketing campaigns and WhatsApp bot', 'medium');
  mainAgent.financial_planning.allocateBudget('compliance', 50000, 'Regulatory compliance and legal', 'medium');
  mainAgent.financial_planning.addRevenueStream('PTAR_contracts', 'Service contracts', 50000, 'high');
  mainAgent.financial_planning.addRevenueStream('consulting', 'Advisory services', 20000, 'medium');
  mainAgent.financial_planning.addRevenueStream('maintenance_contracts', 'Ongoing maintenance', 30000, 'high');
  const cashFlow = mainAgent.financial_planning.projectCashFlow(12);

  // Risk Management
  const finRisks = mainAgent.risk_management.identifyFinancialRisks(1000000, 100000, 'medium');
  const opRisks = mainAgent.risk_management.identifyOperationalRisks();
  const regRisks = mainAgent.risk_management.identifyRegulatoryRisks('environmental');
  for (const risk of [...finRisks, ...opRisks, ...regRisks]) {
    if (risk.mitigation_required) {
      mainAgent.risk_management.createMitigationPlan(
        risk.risk_id,
        [`Implement ${risk.name.toLowerCase().replace(/\s+/g, '_')}`],
        'Corresponding department',
        90
      );
    }
  }

  // Growth Strategy
  const expansionPlan = mainAgent.growth_strategy.planGeographicExpansion(
    ['Medellín', 'Cali', 'Bucaramanga', 'Cartagena'],
    ['Bogotá'],
    150000,
    ['industrial', 'commercial', 'propiedad_horizontal']
  );
  const marketEntry = mainAgent.growth_strategy.planMarketEntry(
    'propiedad_horizontal',
    'Manejo integral de plagas con modelo BOT inversión cero',
    ['regulatory', 'competition'],
    ['partner with local firms', 'digital marketing campaign'],
    50000
  );
  const partnership = mainAgent.growth_strategy.planPartnership(
    'tecnological',
    'IoT sensors provider',
    ['Real-time monitoring', 'Automated reporting', 'Data analytics'],
    20000,
    0.3
  );
  const growthOpportunity = mainAgent.growth_strategy.evaluateGrowthOpportunity(
    'Expansión servicios ambientales a Medellín',
    500000000,
    0.15,
    0.05,
    0.1,
    100000,
    18
  );

  // Innovation
  const rdProject = mainAgent.innovation.startRdProject(
    'PTAR with 90% water recirculation',
    'Desarrollar PTAR con mayor eficiencia de recirculación',
    'technology',
    50000,
    12,
    ['engineers', 'technicians', 'consultants'],
    ['progress_percentage', 'milestone_completion', 'cost_variance']
  );
  const newService = mainAgent.innovation.launchNewService(
    'Manejo integral residencial',
    'Servicios de control de plagas para propiedad horizontal con modelo suscripción',
    'Propiedad horizontal en Bogotá',
    'suscripción_mensual',
    30000,
    8000,
    ['Modelo BOT inversión cero', 'Sustancias biodegradables', 'Telemetría']
  );
  mainAgent.innovation.trackTechnologyTrend(
    'IoT y sensores ambientales',
    'Monitoreo remoto en tiempo real de condiciones de plagas',
    0.65,
    'high',
    true
  );
  mainAgent.innovation.trackTechnologyTrend(
    'Biodigestión avanzada',
    'Recirculación 90%+ agua con sustancias 100% biodegradables',
    0.45,
    'medium',
    true
  );

  // Performance KPIs
  mainAgent.performance_metrics.defineKpi('margen_beneficio', 'financial', 25, 'percentage', 'monthly', 'finance', 'Margen de beneficio operativo mensual');
  mainAgent.performance_metrics.defineKpi('crecimiento_mensual', 'financial', 10, 'percentage', 'monthly', 'finance', 'Crecimiento mensual de ingresos');
  mainAgent.performance_metrics.defineKpi('cobertura_servicios', 'operational', 95, 'percentage', 'weekly', 'operations', 'Porcentaje de servicios ejecutados con éxito');
  mainAgent.performance_metrics.defineKpi('tiempo_respuesta', 'operational', 4, 'hours', 'daily', 'operations', 'Tiempo promedio de respuesta a solicitudes');
  mainAgent.performance_metrics.defineKpi('satisfacción_cliente', 'customer', 90, 'score (1-100)', 'quarterly', 'customer_service', 'Satisfacción del cliente por servicio recibido');
  mainAgent.performance_metrics.defineKpi('tasa_retención', 'customer', 85, 'percentage', 'monthly', 'customer_service', 'Tasa de retención de clientes mensual');

  mainAgent.performance_metrics.recordKpiReading('margen_beneficio', 22, 'Mes de transición presupuestal');
  mainAgent.performance_metrics.recordKpiReading('crecimiento_mensual', 8, 'Crecimiento orgánico');
  mainAgent.performance_metrics.recordKpiReading('cobertura_servicios', 92, 'Alta temporada de operaciones');
  mainAgent.performance_metrics.recordKpiReading('tiempo_respuesta', 3.5, 'Optimización de rutas');
  mainAgent.performance_metrics.recordKpiReading('satisfacción_cliente', 88, 'Encuesta trimestral');
  mainAgent.performance_metrics.recordKpiReading('tasa_retención', 83, 'Fidelización en curso');

  const dashboardPayload = {
    totalAgents: mainAgent.agents.length,
    budget: mainAgent.resource_budget,
    departments: {
      executive: { name: departments.executive || 'Executive Leadership', status: 'active', agents: 1, critical: true },
      operations: { name: departments.operations || 'Operations Management', status: 'active', agents: 2, critical: true },
      analysis: { name: departments.analysis || 'Data Analysis', status: 'active', agents: 1, critical: false },
      coordination: { name: departments.coordination || 'Task Coordination', status: 'active', agents: 1, critical: true }
    },
    psaeingModules: psaeingAgent.getDashboardModules(),
    criticalRecommendations: [
      { area: 'Dashboard Visual', action: 'Implementar dashboard en tiempo real con KPIs', impact: 'Crítico', effort: 'Alto' },
      { area: 'Costeo e Inventarios', action: 'Implementar sistema de costeo e inventario en tiempo real', impact: 'Crítico', effort: 'Alto' },
      { area: 'DIAN', action: 'Automatizar reporte y cumplimiento tributario DIAN', impact: 'Crítico', effort: 'Medio' },
      { area: 'Analítica Financiera', action: 'Implementar modelado financiero predictivo', impact: 'Crítico', effort: 'Alto' },
      { area: 'HSEQ', action: 'Integrar métricas HSEQ al dashboard ejecutivo', impact: 'Alto', effort: 'Medio' }
    ],
    highRecommendations: [
      { area: 'CRM', action: 'Implementar segmentación de clientes y engagement personalizado', impact: 'Alto', effort: 'Medio' },
      { area: 'MIP', action: 'Integrar protocolos preventivos de control de plagas', impact: 'Alto', effort: 'Medio' },
      { area: 'Ventas TPV', action: 'Integrar TPV con inventario y CRM para vista unificada', impact: 'Alto', effort: 'Medio' },
      { area: 'HSEQ', action: 'Integrar métricas HSEQ al dashboard de operaciones', impact: 'Alto', effort: 'Medio' }
    ],
    departmentAlignment: {
      CRM: 'Departamento Ventas/Marketing',
      MIP: 'Departamento Operations/Environment',
      'Dashboard Visual': 'Ejecutivo/Management',
      'Ventas Mostrador TPV': 'Departamento Ventas',
      'Caja Menor': 'Departamento Finance',
      'Costeo e Inventarios': 'Operations/Finance Department',
      DIAN: 'Legal/Compliance Department',
      'Nómina PILA': 'Recursos Humanos',
      'Analítica Financiera': 'Departamento Finance',
      HSEQ: 'HSEQ/Health & Safety Department'
    },
    saeingBusinessLines: [
      { name: 'Concesión Integral - Vertimiento Cero', department: 'Operations', key: ['PTAR BOT', 'recirculación 80%', 'sustancias biodegradables'] },
      { name: 'Licencias y Permisos', department: 'Compliance', key: ['Licencia RAEE', 'PGIRASA', 'Desintegración VFVU'] },
      { name: 'Auditorías Ambientales y SST', department: 'Compliance', key: ['Auditoría ambiental', 'SG-SST'] },
      { name: 'Energías Alternativas', department: 'Operations', key: ['Auditoría energética', 'Eficiencia energética'] },
      { name: 'SAEING Hogar IoT', department: 'Technology', key: ['Monitoreo remoto', 'Control IoT'] }
    ],
    sustainabilityReport: mainAgent.getCompanySustainabilityReport(),
    details: {
      cashFlow,
      expansionPlan,
      marketEntry,
      partnership,
      growthOpportunity,
      rdProject,
      newService,
      whatsappStatus: whatsappBot.getSystemStatus()
    }
  };

  return { mainAgent, dashboardPayload };
}
