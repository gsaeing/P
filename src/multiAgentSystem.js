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
    this.dashboardModules = {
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

  activateModule(moduleKey) {
    if (moduleKey && this.dashboardModules[moduleKey]) {
      this.dashboardModules[moduleKey].status = 'active';
      this.module_status[moduleKey] = 'active';
      return this.dashboardModules[moduleKey];
    }
    return null;
  }

  getDashboardModules() {
    return this.dashboardModules;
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
    this.boardRecommendations = [
      {
        id: 'REC-001',
        priority: 'CRÍTICO',
        area: 'Dashboard Visual',
        moduleKey: 'Dashboard Visual',
        action: 'Implementar dashboard en tiempo real con KPIs',
        impact: 'Crítico',
        effort: 'Alto',
        assignedAgentId: 'performancemetricsagent',
        assignedAgentName: 'PerformanceMetricsAgent',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Tablero ejecutivo en tiempo real conectado a KPIs financieros, operativos y de clientes'
      },
      {
        id: 'REC-002',
        priority: 'CRÍTICO',
        area: 'Costeo e Inventarios',
        moduleKey: 'Costeo e Inventarios',
        action: 'Implementar sistema de costeo e inventario en tiempo real',
        impact: 'Crítico',
        effort: 'Alto',
        assignedAgentId: 'operationsagent',
        assignedAgentName: 'OperationsAgent',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Control de stock e insumos con costeo por orden de servicio en tiempo real'
      },
      {
        id: 'REC-003',
        priority: 'CRÍTICO',
        area: 'DIAN',
        moduleKey: 'DIAN',
        action: 'Automatizar reporte y cumplimiento tributario DIAN',
        impact: 'Crítico',
        effort: 'Medio',
        assignedAgentId: 'riskmanagementagent',
        assignedAgentName: 'RiskManagementAgent',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Flujo automatizado de reportes y control de cumplimiento tributario DIAN'
      },
      {
        id: 'REC-004',
        priority: 'CRÍTICO',
        area: 'Analítica Financiera',
        moduleKey: 'Analítica Financiera',
        action: 'Implementar modelado financiero predictivo',
        impact: 'Crítico',
        effort: 'Alto',
        assignedAgentId: 'financialplanningagent',
        assignedAgentName: 'FinancialPlanningAgent',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Modelo predictivo de ingresos, costos y flujo de caja proyectado a 12 meses'
      },
      {
        id: 'REC-005',
        priority: 'CRÍTICO',
        area: 'HSEQ',
        moduleKey: 'HSEQ',
        action: 'Integrar métricas HSEQ al dashboard ejecutivo',
        impact: 'Alto',
        effort: 'Medio',
        assignedAgentId: 'auditor-as-ambientales-y-sst',
        assignedAgentName: 'Auditorías Ambientales y SST',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Indicadores SG-SST, ambiental y calidad integrados al tablero ejecutivo'
      },
      {
        id: 'REC-006',
        priority: 'ALTO',
        area: 'CRM',
        moduleKey: 'CRM',
        action: 'Implementar segmentación de clientes y engagement personalizado',
        impact: 'Alto',
        effort: 'Medio',
        assignedAgentId: 'saeingwhatsappbot',
        assignedAgentName: 'SAEINGWhatsAppBot',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Segmentación comercial (Propiedad Horizontal, Industrial, Comercial) activa en CRM y WhatsApp'
      },
      {
        id: 'REC-007',
        priority: 'ALTO',
        area: 'MIP',
        moduleKey: 'MIP',
        action: 'Integrar protocolos preventivos de control de plagas',
        impact: 'Alto',
        effort: 'Medio',
        assignedAgentId: 'concesi-n-integral-vertimiento-cero',
        assignedAgentName: 'Concesión Integral - Vertimiento Cero',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Protocolos preventivos MIP digitalizados con sustancias biodegradables EPA/INVIMA'
      },
      {
        id: 'REC-008',
        priority: 'ALTO',
        area: 'Ventas TPV',
        moduleKey: 'Ventas Mostrador TPV',
        action: 'Integrar TPV con inventario y CRM para vista unificada',
        impact: 'Alto',
        effort: 'Medio',
        assignedAgentId: 'psaeingoperationsagent',
        assignedAgentName: 'PSAEINGOperationsAgent',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Punto de venta (TPV) sincronizado con inventarios y directorio CRM'
      },
      {
        id: 'REC-009',
        priority: 'ALTO',
        area: 'HSEQ',
        moduleKey: 'HSEQ',
        action: 'Integrar métricas HSEQ al dashboard de operaciones',
        impact: 'Alto',
        effort: 'Medio',
        assignedAgentId: 'dataagent',
        assignedAgentName: 'DataAgent',
        status: 'pending',
        executedAt: null,
        executionResult: null,
        deliverable: 'Panel operativo HSEQ con alertas preventivas y trazabilidad de auditorías'
      }
    ];
    this.boardExecutionLog = [];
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
    const now = new Date().toISOString();
    const agent_results = this.agents.map((a) => {
      const res = typeof a.execute === 'function' ? a.execute(strategy) : { agent: a.name, status: 'ready' };
      const rt = this._ensureAgentRuntime(a);
      rt.lastActivity = strategy;
      rt.lastUpdated = now;
      rt.executions.unshift({
        id: `EXE-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        task: strategy,
        action: `Ejecución coordinada: ${strategy}`,
        output: res.applicable_services?.length
          ? `Servicios aplicados: ${res.applicable_services.join(', ')}`
          : `Tarea completada en departamento ${a.department || 'operations'}`,
        status: 'completed',
        timestamp: now
      });
      rt.executions = rt.executions.slice(0, 15);
      return res;
    });

    // Also record coordinated execution on strategic agents
    const strategicMap = [
      { agent: this.financial_planning, action: 'Recálculo presupuestal y flujo de caja', output: `Presupuesto $${this.financial_planning.getFinancialSummary().total_budget_allocated.toLocaleString('en-US')} evaluado` },
      { agent: this.risk_management, action: 'Reevaluación de matriz de riesgos', output: `${this.risk_management.identified_risks.length} riesgos monitoreados` },
      { agent: this.growth_strategy, action: 'Actualización de plan de expansión', output: `${this.growth_strategy.expansion_plans.length} planes activos` },
      { agent: this.innovation, action: 'Revisión de proyectos I+D y servicios', output: `Eficiencia innovación: ${this.innovation.getInnovationDashboard().innovation_efficiency_score}/100` },
      { agent: this.performance_metrics, action: 'Consolidación de KPIs estratégicos', output: `Puntaje desempeño: ${this.performance_metrics.getPerformanceDashboard().overall_performance_score}/100` }
    ];
    for (const item of strategicMap) {
      const rt = this._ensureAgentRuntime(item.agent);
      rt.completedTasks += 1;
      rt.lastActivity = `${item.action}: ${strategy}`;
      rt.lastUpdated = now;
      rt.executions.unshift({
        id: `EXE-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        task: strategy,
        action: item.action,
        output: item.output,
        status: 'completed',
        timestamp: now
      });
      rt.executions = rt.executions.slice(0, 15);
    }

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
      total_agent_results: agent_results.length,
      agents_snapshot: this.getAgentsMonitoringSnapshot()
    };
  }

  executeAgentTask(agentId, task) {
    const now = new Date().toISOString();
    const snapshot = this.getAgentsMonitoringSnapshot();
    const targetEntry = snapshot.agents.find((a) => a.id === agentId || a.name === agentId);
    if (!targetEntry) return null;

    const allManaged = [
      ...this.agents,
      this.financial_planning,
      this.risk_management,
      this.growth_strategy,
      this.innovation,
      this.performance_metrics
    ];
    const agentObj = allManaged.find(
      (a) => a.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === targetEntry.id
    );
    if (!agentObj) return null;

    let output = `Tarea "${task}" ejecutada correctamente por ${agentObj.name}`;
    if (typeof agentObj.execute === 'function') {
      const execRes = agentObj.execute(task);
      output = execRes.applicable_services?.length
        ? `Servicios activados: ${execRes.applicable_services.join(', ')}`
        : `Ejecución completada en ${execRes.department || 'operaciones'} (${execRes.specialization || 'general'})`;
    } else if (agentObj === this.financial_planning) {
      const fin = this.financial_planning.getFinancialSummary();
      output = `Análisis financiero actualizado: Presupuesto $${fin.total_budget_allocated.toLocaleString('en-US')}, Ingreso proyectado $${fin.total_monthly_revenue_projected.toLocaleString('en-US')}/mes`;
    } else if (agentObj === this.risk_management) {
      const r = this.risk_management.getRiskDashboard();
      output = `Auditoría de riesgos ejecutada: ${r.total_identified_risks} riesgos, ${r.mitigation_plans_active} planes activos`;
    } else if (agentObj === this.growth_strategy) {
      const g = this.growth_strategy.getGrowthDashboard();
      output = `Evaluación de crecimiento completada: ${g.expansion_plans_developed} planes de expansión, potencial $${g.total_potential_revenue.toLocaleString('en-US')}`;
    } else if (agentObj === this.innovation) {
      const inn = this.innovation.getInnovationDashboard();
      output = `Revisión I+D completada: ${inn.rd_projects_active} proyectos activos, eficiencia ${inn.innovation_efficiency_score}/100`;
    } else if (agentObj === this.performance_metrics) {
      const perf = this.performance_metrics.getPerformanceDashboard();
      output = `Evaluación KPI completada: ${perf.total_kpis_tracked} KPIs, puntaje global ${perf.overall_performance_score}/100`;
    } else if (agentObj instanceof PSAEINGOperationsAgent) {
      output = `Verificación de 10 módulos PSAEING v5 completada (3 activos, 7 brechas priorizadas)`;
    } else if (agentObj instanceof WhatsAppBotMarketingAgent) {
      output = `Campaña y canal WhatsApp (${agentObj.phone_number}) verificado y listo para envío`;
    }

    const rt = this._ensureAgentRuntime(agentObj);
    rt.completedTasks += 1;
    rt.workload = Math.min(95, rt.workload + 8);
    rt.lastActivity = task;
    rt.lastUpdated = now;
    rt.executions.unshift({
      id: `EXE-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      task,
      action: `Ejecución directa: ${task}`,
      output,
      status: 'completed',
      timestamp: now
    });
    rt.executions = rt.executions.slice(0, 15);
    agentObj.status = 'working';

    const updatedSnapshot = this.getAgentsMonitoringSnapshot();
    return {
      executedAgent: updatedSnapshot.agents.find((a) => a.id === targetEntry.id),
      snapshot: updatedSnapshot
    };
  }

  _ensureAgentRuntime(agent, defaults = {}) {
    if (!agent._runtime) {
      agent._runtime = {
        baseWorkload: defaults.baseWorkload ?? 35,
        workload: defaults.baseWorkload ?? 35,
        activeTasks: defaults.activeTasks ?? 1,
        completedTasks: defaults.completedTasks ?? 4,
        latencyMs: defaults.latencyMs ?? 120,
        lastActivity: defaults.lastActivity || 'Monitoreo continuo',
        executions: defaults.executions ? [...defaults.executions] : [],
        lastUpdated: new Date().toISOString()
      };
    }
    return agent._runtime;
  }

  _buildAgentReport(agent, entryMeta) {
    const now = new Date().toISOString();
    const dateStr = now.slice(0, 10);

    if (agent === this.financial_planning) {
      const fin = this.financial_planning.getFinancialSummary();
      const cf = this.financial_planning.cash_flow_projections || [];
      const lastMonth = cf[cf.length - 1] || { projected_revenue: 0, projected_expenses: 0, cumulative_cash: 0 };
      return [
        {
          reportId: 'REP-FIN-01',
          title: 'Informe de Salud Financiera y Flujo de Caja 12M',
          type: 'Financiero',
          status: 'Generado',
          generatedAt: now,
          summary: `Presupuesto asignado de $${fin.total_budget_allocated.toLocaleString('en-US')} con ingresos mensuales proyectados de $${fin.total_monthly_revenue_projected.toLocaleString('en-US')} y flujo de caja acumulado ${lastMonth.cumulative_cash >= 0 ? 'POSITIVO' : 'NEGATIVO'}.`,
          metrics: {
            'Presupuesto Total': `$${fin.total_budget_allocated.toLocaleString('en-US')}`,
            'Ingreso Mensual Proyectado': `$${fin.total_monthly_revenue_projected.toLocaleString('en-US')}`,
            'Margen General': `${fin.overall_profit_margin}%`,
            'Flujo Acumulado Mes 12': `$${Number(lastMonth.cumulative_cash).toLocaleString('en-US')}`
          },
          recommendations: [
            'Mantener 40% del presupuesto en operaciones PTAR y 20% en mantenimiento recurrente.',
            'Fortalecer contratos de mantenimiento y asesoría para estabilizar ingresos mensuales.',
            'Monitorear relación ingreso/gasto mensualmente ante inflación proyectada del 1%.'
          ],
          textReport: `REPORTE FINANCIERO - SAEING SAS\nFecha: ${dateStr}\nPresupuesto asignado: $${fin.total_budget_allocated.toLocaleString('en-US')}\nIngresos mensuales proyectados: $${fin.total_monthly_revenue_projected.toLocaleString('en-US')}\nStreams de ingresos activos: ${fin.number_of_revenue_streams}\nMargen operativo objetivo/actual: ${fin.overall_profit_margin}%\nProyección flujo de caja (Mes 12): Ingreso $${lastMonth.projected_revenue}, Gasto $${lastMonth.projected_expenses}, Acumulado $${lastMonth.cumulative_cash}`
        }
      ];
    }

    if (agent === this.risk_management) {
      const rd = this.risk_management.getRiskDashboard();
      const risks = this.risk_management.identified_risks;
      return [
        {
          reportId: 'REP-RSK-01',
          title: 'Informe de Matriz de Riesgos y Planes de Mitigación',
          type: 'Riesgos y Cumplimiento',
          status: 'Generado',
          generatedAt: now,
          summary: `${rd.total_identified_risks} riesgos identificados en Colombia (${rd.critical_risks} críticos, ${rd.high_risks} altos) con ${rd.mitigation_plans_active} planes de mitigación activos a 90 días.`,
          metrics: {
            'Riesgos Identificados': rd.total_identified_risks,
            'Riesgos Críticos': rd.critical_risks,
            'Planes de Mitigación Activos': rd.mitigation_plans_active,
            'Jurisdicción': rd.country
          },
          recommendations: risks.map((r) => `[${r.severity.toUpperCase()}] ${r.name}: ${r.description}`),
          textReport: `REPORTE DE GESTIÓN DE RIESGOS (${rd.country})\nFecha: ${dateStr}\nTotal riesgos: ${rd.total_identified_risks}\nCríticos: ${rd.critical_risks} | Altos: ${rd.high_risks}\nPlanes de mitigación activos: ${rd.mitigation_plans_active}\n\nDetalle:\n${risks.map((r) => `- (${r.risk_id}) ${r.name} [${r.severity}]: ${r.description}`).join('\n')}`
        }
      ];
    }

    if (agent === this.growth_strategy) {
      const gd = this.growth_strategy.getGrowthDashboard();
      const plan = this.growth_strategy.expansion_plans[0];
      return [
        {
          reportId: 'REP-GRW-01',
          title: 'Informe de Estrategia de Crecimiento y Expansión Geográfica',
          type: 'Estrategia y Expansión',
          status: 'Generado',
          generatedAt: now,
          summary: `Plan de expansión en 3 fases desde Bogotá hacia ${plan?.new_markets?.join(', ') || 'Medellín, Cali'} con enfoque en propiedad horizontal e industria.`,
          metrics: {
            'Planes de Expansión': gd.expansion_plans_developed,
            'Entradas a Mercado': gd.market_entries_planned,
            'Alianzas Evaluadas': gd.partnership_opportunities,
            'Potencial Ingresos': `$${gd.total_potential_revenue.toLocaleString('en-US')}`
          },
          recommendations: [
            'Priorizar fase 1 en Medellín con socios locales y modelo BOT inversión cero.',
            'Captar segmento propiedad horizontal con suscripción mensual y campaña digital.',
            'Integrar proveedor de sensores IoT (ROI esperado 30%).'
          ],
          textReport: `REPORTE DE ESTRATEGIA DE CRECIMIENTO\nFecha: ${dateStr}\nMercado foco: ${gd.focus_market}\nCiudades objetivo: ${plan?.new_markets?.join(', ') || 'N/A'}\nPresupuesto expansión: $${(plan?.budget_available || 0).toLocaleString('en-US')}\nPotencial estimado: $${gd.total_potential_revenue.toLocaleString('en-US')}`
        }
      ];
    }

    if (agent === this.innovation) {
      const id = this.innovation.getInnovationDashboard();
      return [
        {
          reportId: 'REP-INN-01',
          title: 'Informe de Innovación, Proyectos I+D y Nuevos Servicios',
          type: 'Innovación y Tecnología',
          status: 'Generado',
          generatedAt: now,
          summary: `${id.rd_projects_active} proyecto(s) I+D activos (PTAR recirculación 90%), ${id.new_services_planned} servicio(s) nuevo(s) en lanzamiento y puntaje de eficiencia ${id.innovation_efficiency_score}/100.`,
          metrics: {
            'Proyectos I+D Activos': id.rd_projects_active,
            'Servicios Nuevos': id.new_services_planned,
            'Tendencias Monitoreadas': id.technology_trends_monitored,
            'Eficiencia Innovación': `${id.innovation_efficiency_score}/100`
          },
          recommendations: [
            'Completar hitos de PTAR con 90% de recirculación de agua en 12 meses.',
            'Escalar servicio Manejo Integral Residencial (punto de equilibrio: 3.8 meses).',
            'Adoptar sensores IoT ambientales y biodigestión avanzada.'
          ],
          textReport: `REPORTE DE INNOVACIÓN Y I+D\nFecha: ${dateStr}\nProyectos I+D activos: ${id.rd_projects_active}\nServicios nuevos: ${id.new_services_planned}\nTendencias tecnológicas monitoreadas: ${id.technology_trends_monitored}\nPuntaje de eficiencia: ${id.innovation_efficiency_score}/100`
        }
      ];
    }

    if (agent === this.performance_metrics) {
      const pd = this.performance_metrics.getPerformanceDashboard();
      const kpiLines = Object.entries(this.performance_metrics.kpi_definitions).map(([k, def]) => {
        const readings = this.performance_metrics.kpi_readings[k] || [];
        const latest = readings[readings.length - 1];
        return `- ${k}: actual ${latest?.value ?? 'N/A'} vs meta ${def.target_value} ${def.measurement_unit}`;
      });
      return [
        {
          reportId: 'REP-KPI-01',
          title: 'Informe Ejecutivo de KPIs y Desempeño Organizacional',
          type: 'Desempeño KPIs',
          status: 'Generado',
          generatedAt: now,
          summary: `Puntuación general de desempeño ${pd.overall_performance_score}/100 sobre ${pd.total_kpis_tracked} KPIs (Financieros: ${pd.financial_kpis_count}, Operacionales: ${pd.operational_kpis_count}, Cliente: ${pd.customer_kpis_count}).`,
          metrics: {
            'Puntuación General': `${pd.overall_performance_score}/100`,
            'KPIs Monitoreados': pd.total_kpis_tracked,
            'Nivel Excelente': pd.kpis_excellent,
            'Nivel Bueno': pd.kpis_good
          },
          recommendations: kpiLines,
          textReport: `REPORTE DE DESEMPEÑO Y KPIs\nFecha: ${dateStr}\nPuntuación general: ${pd.overall_performance_score}/100\nTotal KPIs: ${pd.total_kpis_tracked}\n\nLecturas:\n${kpiLines.join('\n')}`
        }
      ];
    }

    if (agent instanceof PSAEINGOperationsAgent) {
      const mods = agent.getDashboardModules();
      const total = Object.keys(mods).length;
      const active = Object.values(mods).filter((m) => m.status === 'active').length;
      const gaps = Object.entries(mods).filter(([, m]) => m.status === 'gap').map(([k]) => k);
      return [
        {
          reportId: 'REP-PSAEING-01',
          title: 'Informe de Brechas PSAEING v5 y Recomendaciones al Consejo',
          type: 'Operativo ERP',
          status: 'Generado',
          generatedAt: now,
          summary: `${total} módulos evaluados en PSAEING v5: ${active} activos, ${gaps.length} brechas detectadas (${gaps.join(', ')}).`,
          metrics: {
            'Módulos Evaluados': total,
            'Módulos Activos': active,
            'Brechas Críticas': gaps.length,
            'Cobertura Inicial': `${Math.round(((total - gaps.length) / total) * 100)}%`
          },
          recommendations: [
            'Prioridad Crítica: Implementar Dashboard Visual en tiempo real con KPIs.',
            'Automatizar cumplimiento tributario DIAN y sistema de Costeo e Inventarios.',
            'Integrar Analítica Financiera predictiva y métricas HSEQ.'
          ],
          textReport: `INFORME DE BRECHAS PSAEING v5 - JUNTA DIRECTIVA\nFecha: ${dateStr}\nMódulos evaluados: ${total}\nActivos: ${active}\nBrechas identificadas (${gaps.length}): ${gaps.join(', ')}`
        }
      ];
    }

    if (agent instanceof WhatsAppBotMarketingAgent) {
      const st = agent.getSystemStatus();
      return [
        {
          reportId: 'REP-WA-01',
          title: 'Informe de Campañas y Captación WhatsApp Bot',
          type: 'Marketing Digital',
          status: 'Generado',
          generatedAt: now,
          summary: `Bot operativo en línea ${st.phone_number} con plantillas para segmento propiedad horizontal e industria.`,
          metrics: {
            'Línea WhatsApp': st.phone_number,
            'Suscriptores': st.total_subscribers,
            'Campañas Totales': st.total_campaigns,
            'Campañas Activas': st.active_campaigns
          },
          recommendations: [
            'Ejecutar campaña de lanzamiento Propiedad Horizontal con primera mensualidad gratuita.',
            'Segmentar leads por ciudad (Bogotá, Medellín, Cali) para seguimiento comercial.'
          ],
          textReport: `INFORME WHATSAPP MARKETING BOT (${st.phone_number})\nFecha: ${dateStr}\nSuscriptores registrados: ${st.total_subscribers}\nCampañas activas: ${st.active_campaigns}\nCampañas totales: ${st.total_campaigns}`
        }
      ];
    }

    if (agent instanceof SaeingBusinessLineAgent) {
      return [
        {
          reportId: `REP-BL-${entryMeta.id.toUpperCase()}`,
          title: `Informe de Línea de Negocio: ${agent.name}`,
          type: 'Línea de Negocio SAEING',
          status: 'Generado',
          generatedAt: now,
          summary: `${agent.description} Servicios clave: ${agent.key_services.join(', ')}.`,
          metrics: {
            'Departamento': agent.department,
            'Servicios Clave': agent.key_services.length,
            'Proyectos Activos': agent.metrics.active_projects,
            'Ejecuciones': agent.project_history.length
          },
          recommendations: agent.key_services.map((s) => `Mantener estándar operativo y comercial en ${s}.`),
          textReport: `INFORME LÍNEA DE NEGOCIO: ${agent.name}\nFecha: ${dateStr}\nDepartamento: ${agent.department}\nEspecialización: ${agent.specialization}\nDescripción: ${agent.description}\nServicios clave: ${agent.key_services.join(', ')}`
        }
      ];
    }

    // Core EnterpriseAgent
    const pm = agent.performance_metrics || {};
    return [
      {
        reportId: `REP-CORE-${entryMeta.id.toUpperCase()}`,
        title: `Informe Operativo de ${agent.name}`,
        type: 'Agente Base Empresarial',
        status: 'Generado',
        generatedAt: now,
        summary: `Agente especializado en ${agent.specialization} (${agent.department}). Tasa de éxito ${Math.round((pm.success_rate || 1) * 100)}%.`,
        metrics: {
          'Departamento': agent.department,
          'Especialización': agent.specialization,
          'Tareas Completadas': entryMeta.completedTasks,
          'Tasa de Éxito': `${Math.round((pm.success_rate || 1) * 100)}%`
        },
        recommendations: [
          `Continuar soporte continuo en ${agent.specialization} para el departamento ${agent.department}.`
        ],
        textReport: `INFORME DE AGENTE BASE: ${agent.name}\nFecha: ${dateStr}\nDepartamento: ${agent.department}\nEspecialización: ${agent.specialization}\nTareas completadas: ${entryMeta.completedTasks}`
      }
    ];
  }

  tickAgentWorkloads() {
    const allManaged = [
      ...this.agents,
      this.financial_planning,
      this.risk_management,
      this.growth_strategy,
      this.innovation,
      this.performance_metrics
    ];
    if (allManaged.some((agent) => !agent._runtime)) {
      this.getAgentsMonitoringSnapshot();
    }
    const now = new Date().toISOString();
    for (const agent of allManaged) {
      const rt = this._ensureAgentRuntime(agent);
      const delta = Math.floor(Math.random() * 11) - 5; // -5..+5% live variance
      rt.workload = Math.max(8, Math.min(96, rt.workload + delta));
      rt.latencyMs = Math.max(45, Math.min(480, rt.latencyMs + (Math.floor(Math.random() * 21) - 10)));
      if (rt.workload >= 75) {
        agent.status = 'working';
        rt.activeTasks = Math.max(2, rt.activeTasks);
      } else if (rt.workload >= 30) {
        agent.status = 'active';
      } else {
        agent.status = 'idle';
      }
      rt.lastUpdated = now;
    }
  }

  getAgentsMonitoringSnapshot() {
    const now = new Date().toISOString();
    const entries = [];

    const strategicAgents = [
      {
        agent: this.financial_planning,
        department: 'finance',
        specialization: 'Planificación financiera y flujo de caja',
        category: 'strategic',
        defaults: {
          baseWorkload: 64,
          activeTasks: Object.keys(this.financial_planning.revenue_streams).length,
          completedTasks: Object.keys(this.financial_planning.budget_allocations).length + 6,
          latencyMs: 112,
          lastActivity: 'Proyección flujo de caja 12 meses',
          executions: [
            { id: 'FIN-01', task: 'Asignar presupuesto departamental', action: 'Distribución $1,000,000 en 6 áreas', output: 'Operations $400k, Mantenimiento $200k, Expansión $150k', status: 'completed', timestamp: now },
            { id: 'FIN-02', task: 'Proyectar flujo de caja 12 meses', action: 'Simulación ingresos vs gastos con crecimiento 2%/mes', output: 'Flujo acumulado POSITIVO al mes 12', status: 'completed', timestamp: now }
          ]
        }
      },
      {
        agent: this.risk_management,
        department: 'compliance',
        specialization: 'Evaluación y mitigación de riesgos',
        category: 'strategic',
        defaults: {
          baseWorkload: 72,
          activeTasks: this.risk_management.identified_risks.length,
          completedTasks: Object.keys(this.risk_management.mitigation_plans).length + 3,
          latencyMs: 145,
          lastActivity: 'Monitoreo riesgos regulatorios Colombia',
          executions: [
            { id: 'RSK-01', task: 'Identificar riesgos financieros, operativos y regulatorios', action: 'Escaneo matriz ambiental Colombia (DIAN/INVIMA)', output: `${this.risk_management.identified_risks.length} riesgos identificados`, status: 'completed', timestamp: now },
            { id: 'RSK-02', task: 'Generar planes de mitigación 90 días', action: 'Creación de planes por riesgo crítico/alto', output: `${Object.keys(this.risk_management.mitigation_plans).length} planes activos`, status: 'completed', timestamp: now }
          ]
        }
      },
      {
        agent: this.growth_strategy,
        department: 'expansion',
        specialization: 'Expansión geográfica y entrada a mercados',
        category: 'strategic',
        defaults: {
          baseWorkload: 58,
          activeTasks: this.growth_strategy.expansion_plans.length + this.growth_strategy.market_entries.length,
          completedTasks: 5,
          latencyMs: 134,
          lastActivity: 'Evaluación expansión Medellín y Cali',
          executions: [
            { id: 'GRW-01', task: 'Planificar expansión geográfica', action: 'Hoja de ruta 3 fases desde Bogotá', output: 'Ciudades: Medellín, Cali, Bucaramanga, Cartagena', status: 'completed', timestamp: now },
            { id: 'GRW-02', task: 'Evaluar entrada a Propiedad Horizontal y alianza IoT', action: 'Cálculo de score de oportunidad y ROI', output: 'Probabilidad éxito 75%, alianza IoT ROI 30%', status: 'completed', timestamp: now }
          ]
        }
      },
      {
        agent: this.innovation,
        department: 'innovation',
        specialization: 'Proyectos I+D y tendencias tecnológicas',
        category: 'strategic',
        defaults: {
          baseWorkload: 61,
          activeTasks: this.innovation.rd_projects.length + this.innovation.new_services.length,
          completedTasks: this.innovation.technology_trends.length + 4,
          latencyMs: 158,
          lastActivity: 'Seguimiento PTAR recirculación 90%',
          executions: [
            { id: 'INN-01', task: 'Iniciar proyecto I+D PTAR 90%', action: 'Definición de hitos a 12 meses ($50,000)', output: '3 hitos definidos con equipo de ingeniería', status: 'completed', timestamp: now },
            { id: 'INN-02', task: 'Lanzar servicio Manejo Integral Residencial', action: 'Modelado suscripción mensual y punto de equilibrio', output: 'Break-even estimado: 3.8 meses', status: 'completed', timestamp: now }
          ]
        }
      },
      {
        agent: this.performance_metrics,
        department: 'executive',
        specialization: 'Seguimiento de KPIs y desempeño',
        category: 'strategic',
        defaults: {
          baseWorkload: 52,
          activeTasks: Object.keys(this.performance_metrics.kpi_definitions).length,
          completedTasks: 12,
          latencyMs: 96,
          lastActivity: 'Consolidación tablero de KPIs',
          executions: [
            { id: 'KPI-01', task: 'Definir y registrar 6 KPIs clave', action: 'Evaluación financiera, operacional y de cliente', output: 'Margen 22%, Cobertura 92%, Satisfacción 88/100', status: 'completed', timestamp: now },
            { id: 'KPI-02', task: 'Calcular puntuación global de desempeño', action: 'Agregación ponderada de metas', output: `Score consolidado: ${this.performance_metrics.getPerformanceDashboard().overall_performance_score}/100`, status: 'completed', timestamp: now }
          ]
        }
      }
    ];

    for (const item of strategicAgents) {
      const rt = this._ensureAgentRuntime(item.agent, item.defaults);
      const entryMeta = {
        id: item.agent.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: item.agent.name,
        department: item.department,
        specialization: item.specialization,
        category: item.category,
        status: item.agent.status === 'initialized' ? 'active' : item.agent.status,
        workloadPercent: rt.workload,
        activeTasks: rt.activeTasks,
        completedTasks: rt.completedTasks,
        latencyMs: rt.latencyMs,
        lastActivity: rt.lastActivity,
        executions: rt.executions,
        lastUpdated: rt.lastUpdated || now
      };
      entryMeta.reports = this._buildAgentReport(item.agent, entryMeta);
      entries.push(entryMeta);
    }

    for (const agent of this.agents) {
      const isBusinessLine = agent instanceof SaeingBusinessLineAgent;
      const isPsaeing = agent instanceof PSAEINGOperationsAgent;
      const isWhatsapp = agent instanceof WhatsAppBotMarketingAgent;
      const category = isBusinessLine
        ? 'business_line'
        : isPsaeing || isWhatsapp
          ? 'operations'
          : 'core';

      const defaultWorkload = isBusinessLine
        ? 45 + Math.min(40, (agent.key_services?.length || 2) * 10)
        : isPsaeing
          ? 78
          : isWhatsapp
            ? 42
            : 48;

      const defaultActivity = isPsaeing
        ? 'Análisis de brechas módulos PSAEING v5'
        : isWhatsapp
          ? `Canal WhatsApp ${agent.phone_number}`
          : isBusinessLine
            ? `Gestión línea ${agent.name}`
            : agent.performance_metrics?.last_activity || `Coordinación ${agent.specialization}`;

      const defaultExecutions = isPsaeing
        ? [
            { id: 'PSA-01', task: 'Parsear módulos PSAEING v5', action: 'Detección de 10 módulos ERP', output: 'CRM, MIP, TPV, DIAN, PILA, HSEQ y Analítica mapeados', status: 'completed', timestamp: now },
            { id: 'PSA-02', task: 'Analizar brechas operativas', action: 'Comparación estado actual vs objetivo', output: '3 módulos activos y 7 brechas priorizadas para junta', status: 'completed', timestamp: now }
          ]
        : isWhatsapp
          ? [
              { id: 'WA-01', task: 'Configurar línea y plantillas comerciales', action: `Inicialización canal ${agent.phone_number}`, output: 'Plantillas de bienvenida, oferta BOT y recordatorios listas', status: 'completed', timestamp: now }
            ]
          : isBusinessLine
            ? [
                { id: `BL-${agent.name.slice(0, 4).toUpperCase()}`, task: `Operar servicios ${agent.name}`, action: `Coordinación de ${agent.key_services.join(', ')}`, output: `${agent.key_services.length} servicios clave activos en ${agent.department}`, status: 'completed', timestamp: now }
              ]
            : [
                { id: `CORE-${agent.name.slice(0, 4).toUpperCase()}`, task: `Ejecutar tareas de ${agent.specialization}`, action: `Soporte continuo al departamento ${agent.department}`, output: `Agente operativo y disponible para coordinación`, status: 'completed', timestamp: now }
              ];

      const rt = this._ensureAgentRuntime(agent, {
        baseWorkload: defaultWorkload,
        activeTasks: isPsaeing ? 7 : isBusinessLine ? Math.max(1, agent.metrics?.active_projects || 2) : 2,
        completedTasks: agent.performance_metrics?.tasks_completed || (isPsaeing ? 10 : 6),
        latencyMs: isPsaeing ? 165 : isWhatsapp ? 95 : 110,
        lastActivity: defaultActivity,
        executions: defaultExecutions
      });

      const taskDone =
        (agent.performance_metrics?.tasks_completed || 0) + rt.completedTasks;

      const entryMeta = {
        id: agent.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: agent.name,
        department: agent.department || (isPsaeing ? 'operations' : isWhatsapp ? 'marketing' : 'operations'),
        specialization: agent.specialization || (isPsaeing ? 'ERP y control operativo PSAEING v5' : 'Marketing conversacional WhatsApp'),
        category,
        status: agent.status === 'initialized' || agent.status === 'ready' ? 'active' : (agent.status || 'active'),
        workloadPercent: rt.workload,
        activeTasks: rt.activeTasks,
        completedTasks: taskDone,
        latencyMs: rt.latencyMs,
        lastActivity: agent.performance_metrics?.last_activity || rt.lastActivity,
        executions: rt.executions,
        lastUpdated: rt.lastUpdated || now
      };
      entryMeta.reports = this._buildAgentReport(agent, entryMeta);
      entries.push(entryMeta);
    }

    const totalAgents = entries.length;
    const activeCount = entries.filter((a) => a.status === 'active' || a.status === 'working').length;
    const workingCount = entries.filter((a) => a.status === 'working').length;
    const avgWorkload = totalAgents
      ? Math.round(entries.reduce((acc, a) => acc + a.workloadPercent, 0) / totalAgents)
      : 0;
    const totalCompletedTasks = entries.reduce((acc, a) => acc + a.completedTasks, 0);

    return {
      updatedAt: now,
      summary: {
        totalAgents,
        activeCount,
        workingCount,
        idleCount: entries.filter((a) => a.status === 'idle').length,
        avgWorkloadPercent: avgWorkload,
        totalCompletedTasks
      },
      agents: entries
    };
  }

  getPsaeingAgent() {
    return this.agents.find((a) => a instanceof PSAEINGOperationsAgent) || null;
  }

  getBoardRecommendations() {
    const psaeingAgent = this.getPsaeingAgent();
    const modules = psaeingAgent ? psaeingAgent.getDashboardModules() : {};
    const recommendations = this.boardRecommendations.map((rec) => ({
      ...rec,
      moduleStatus: rec.moduleKey && modules[rec.moduleKey] ? modules[rec.moduleKey].status : 'active'
    }));
    const criticalRecommendations = recommendations.filter((r) => r.priority === 'CRÍTICO');
    const highRecommendations = recommendations.filter((r) => r.priority === 'ALTO');
    const total = recommendations.length;
    const executed = recommendations.filter((r) => r.status === 'executed').length;
    const pending = total - executed;
    const criticalPending = criticalRecommendations.filter((r) => r.status !== 'executed').length;
    const progressPercent = total > 0 ? Math.round((executed / total) * 100) : 0;

    return {
      summary: {
        total,
        executed,
        pending,
        criticalPending,
        progressPercent
      },
      criticalRecommendations,
      highRecommendations,
      recommendations,
      executionLog: this.boardExecutionLog.slice(0, 20)
    };
  }

  executeBoardRecommendation(recId) {
    const rec = this.boardRecommendations.find((r) => r.id === recId);
    if (!rec) return null;

    if (rec.status === 'executed') {
      return {
        alreadyExecuted: true,
        recommendation: { ...rec },
        boardRecommendations: this.getBoardRecommendations(),
        psaeingModules: this.getPsaeingAgent()?.getDashboardModules() || {},
        agents_snapshot: this.getAgentsMonitoringSnapshot(),
        sustainabilityReport: this.getCompanySustainabilityReport()
      };
    }

    const now = new Date().toISOString();
    const psaeingAgent = this.getPsaeingAgent();
    if (psaeingAgent && rec.moduleKey) {
      psaeingAgent.activateModule(rec.moduleKey);
    }

    // Apply tangible domain side effects in the multi-agent system
    if (rec.id === 'REC-001') {
      this.performance_metrics.recordKpiReading('cobertura_servicios', 96, 'Dashboard Visual KPI en tiempo real implementado');
      this.performance_metrics.recordKpiReading('satisfacción_cliente', 91, 'Visibilidad ejecutiva activa');
    } else if (rec.id === 'REC-002') {
      this.financial_planning.calculateProfitability(110000, 68200, 'costeo_inventarios_opt');
    } else if (rec.id === 'REC-003') {
      for (const risk of this.risk_management.identified_risks) {
        if (risk.category === 'regulatory' && this.risk_management.mitigation_plans[risk.risk_id]) {
          this.risk_management.mitigation_plans[risk.risk_id].progress = 100;
          this.risk_management.mitigation_plans[risk.risk_id].status = 'completed';
        }
      }
    } else if (rec.id === 'REC-004') {
      this.financial_planning.projectCashFlow(12);
      this.performance_metrics.recordKpiReading('margen_beneficio', 35, 'Modelado financiero predictivo activo');
    } else if (rec.id === 'REC-006') {
      this.performance_metrics.recordKpiReading('tasa_retención', 88, 'Segmentación CRM y engagement WhatsApp activo');
      const wa = this.agents.find((a) => a instanceof WhatsAppBotMarketingAgent);
      if (wa && wa.campaigns.length === 0) {
        const camp = wa.createCampaign('Segmentación CRM Consejo', 'propiedad_horizontal', [
          { text: 'Programa de fidelización y mantenimiento preventivo SAEING.', type: 'service_offer' }
        ]);
        camp.status = 'active';
      }
    } else if (rec.id === 'REC-007') {
      this.performance_metrics.recordKpiReading('tiempo_respuesta', 3.2, 'Protocolos preventivos MIP integrados');
    } else if (rec.id === 'REC-008') {
      this.performance_metrics.recordKpiReading('crecimiento_mensual', 11, 'TPV integrado con Inventario y CRM');
    }

    // Dispatch execution onto the responsible AI agent so its timeline, workload, and reports update
    const taskDescription = `[Consejo ${rec.id}] ${rec.area}: ${rec.action}`;
    let execRes = this.executeAgentTask(rec.assignedAgentId, taskDescription);
    if (!execRes) {
      execRes = this.executeAgentTask('psaeingoperationsagent', taskDescription);
    }

    rec.status = 'executed';
    rec.executedAt = now;
    rec.executionResult = `${rec.deliverable}. Módulo "${rec.moduleKey}" activado en PSAEING v5.`;

    this.boardExecutionLog.unshift({
      id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      recommendationId: rec.id,
      area: rec.area,
      priority: rec.priority,
      action: rec.action,
      agentName: execRes?.executedAgent?.name || rec.assignedAgentName,
      result: rec.executionResult,
      timestamp: now
    });
    this.boardExecutionLog = this.boardExecutionLog.slice(0, 30);

    return {
      alreadyExecuted: false,
      recommendation: { ...rec, moduleStatus: psaeingAgent?.getDashboardModules()[rec.moduleKey]?.status || 'active' },
      boardRecommendations: this.getBoardRecommendations(),
      psaeingModules: psaeingAgent ? psaeingAgent.getDashboardModules() : {},
      agents_snapshot: this.getAgentsMonitoringSnapshot(),
      sustainabilityReport: this.getCompanySustainabilityReport()
    };
  }

  executeCriticalBoardRecommendations() {
    const pendingCritical = this.boardRecommendations.filter(
      (r) => r.priority === 'CRÍTICO' && r.status !== 'executed'
    );
    const executedList = [];
    for (const rec of pendingCritical) {
      const res = this.executeBoardRecommendation(rec.id);
      if (res && !res.alreadyExecuted) {
        executedList.push(res.recommendation);
      }
    }
    return {
      executedCount: executedList.length,
      executedRecommendations: executedList,
      boardRecommendations: this.getBoardRecommendations(),
      psaeingModules: this.getPsaeingAgent()?.getDashboardModules() || {},
      agents_snapshot: this.getAgentsMonitoringSnapshot(),
      sustainabilityReport: this.getCompanySustainabilityReport()
    };
  }

  executeAllBoardRecommendations() {
    const pending = this.boardRecommendations.filter((r) => r.status !== 'executed');
    const executedList = [];
    for (const rec of pending) {
      const res = this.executeBoardRecommendation(rec.id);
      if (res && !res.alreadyExecuted) {
        executedList.push(res.recommendation);
      }
    }
    return {
      executedCount: executedList.length,
      executedRecommendations: executedList,
      boardRecommendations: this.getBoardRecommendations(),
      psaeingModules: this.getPsaeingAgent()?.getDashboardModules() || {},
      agents_snapshot: this.getAgentsMonitoringSnapshot(),
      sustainabilityReport: this.getCompanySustainabilityReport()
    };
  }

  getAllAgentReports() {
    const snapshot = this.getAgentsMonitoringSnapshot();
    const reports = [];
    for (const agent of snapshot.agents) {
      for (const rep of agent.reports || []) {
        reports.push({
          ...rep,
          agentId: agent.id,
          agentName: agent.name,
          department: agent.department
        });
      }
    }
    return {
      generatedAt: snapshot.updatedAt,
      totalReports: reports.length,
      executiveSustainabilityReport: this.getCompanySustainabilityReport(),
      reports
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
