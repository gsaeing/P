import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildMultiAgentSystem } from './src/multiAgentSystem.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(express.json());

const { mainAgent, dashboardPayload } = buildMultiAgentSystem();

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    system: 'PSAEING v5 Multi-Agent System',
    nit: process.env.COMPANY_NIT || '900.334.367-6',
    agents: mainAgent.agents.length,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/dashboard', (_req, res) => {
  const boardRecs = mainAgent.getBoardRecommendations();
  const psaeingModules = mainAgent.getPsaeingAgent()?.getDashboardModules() || dashboardPayload.psaeingModules;
  res.json({
    ...dashboardPayload,
    psaeingModules,
    boardRecommendations: boardRecs,
    criticalRecommendations: boardRecs.criticalRecommendations,
    highRecommendations: boardRecs.highRecommendations,
    agentsMonitoring: mainAgent.getAgentsMonitoringSnapshot(),
    sustainabilityReport: mainAgent.getCompanySustainabilityReport()
  });
});

app.get('/api/recommendations', (_req, res) => {
  res.json(mainAgent.getBoardRecommendations());
});

app.post('/api/recommendations/execute-critical', (_req, res) => {
  const result = mainAgent.executeCriticalBoardRecommendations();
  res.json(result);
});

app.post('/api/recommendations/execute-all', (_req, res) => {
  const result = mainAgent.executeAllBoardRecommendations();
  res.json(result);
});

app.post('/api/recommendations/:id/execute', (req, res) => {
  const result = mainAgent.executeBoardRecommendation(req.params.id);
  if (!result) {
    return res.status(404).json({ error: 'Recomendación no encontrada' });
  }
  return res.json(result);
});

app.get('/api/agents/status', (_req, res) => {
  mainAgent.tickAgentWorkloads();
  res.json(mainAgent.getAgentsMonitoringSnapshot());
});

app.get('/api/agents/:id/details', (req, res) => {
  const snapshot = mainAgent.getAgentsMonitoringSnapshot();
  const agent = snapshot.agents.find((a) => a.id === req.params.id);
  if (!agent) {
    return res.status(404).json({ error: 'Agente no encontrado' });
  }
  return res.json(agent);
});

app.post('/api/agents/:id/execute', (req, res) => {
  const task = req.body?.task || 'Ejecución operativa bajo demanda';
  const result = mainAgent.executeAgentTask(req.params.id, task);
  if (!result) {
    return res.status(404).json({ error: 'Agente no encontrado' });
  }
  return res.json(result);
});

app.get('/api/reports', (_req, res) => {
  res.json(mainAgent.getAllAgentReports());
});

app.get('/api/sustainability-report', (_req, res) => {
  res.json(mainAgent.getCompanySustainabilityReport());
});

app.get('/api/optimization', (_req, res) => {
  res.json({
    company: 'Soluciones Ambientales e Ingenieriles SAS',
    nit: process.env.COMPANY_NIT || '900.334.367-6',
    overall_score: 85,
    status: 'EXCELENTE',
    financial: {
      budget_reallocation: { ipm: '40%', tank_cleaning: '30%', special_services: '30%', total_budget: 380000 },
      revenue_projections: { ipm_monthly: 50000, tank_cleaning_monthly: 35000, special_services_monthly: 25000, total_monthly: 110000 },
      profitability_target: 35,
      actual_margin: 38,
      cash_flow_positive: true
    },
    risk: mainAgent.risk_management.getRiskDashboard(),
    growth: mainAgent.growth_strategy.getGrowthDashboard(),
    innovation: mainAgent.innovation.getInnovationDashboard(),
    performance: mainAgent.performance_metrics.getPerformanceDashboard()
  });
});

app.post('/api/agents/execute', (req, res) => {
  const strategy = req.body?.strategy || 'Optimización operativa integral PSAEING v5';
  const result = mainAgent.administerCompany(strategy);
  mainAgent.tickAgentWorkloads();
  res.json({
    ...result,
    agents_snapshot: mainAgent.getAgentsMonitoringSnapshot()
  });
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/dashboard.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`PSAEING v5 Multi-Agent Dashboard running on http://${HOST}:${PORT}`);
});
