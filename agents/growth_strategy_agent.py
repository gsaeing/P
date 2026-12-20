class GrowthStrategyAgent:
    def __init__(self):
        self.name = "GrowthStrategyAgent"
        self.expansion_plans = []
        self.market_entries = []
        self.partnership_opportunities = []
        self.growth_metrics = {}
        self.status = "initialized"
        self.market_focus = "colombia"
    
    def plan_geographic_expansion(self, target_cities, current_coverage_cities, budget_available, priority_sectors=None):
        """Create a geographic expansion plan"""
        expansion_plan = {
            "plan_id": len(self.expansion_plans) + 1,
            "target_cities": target_cities,
            "current_coverage": current_coverage_cities,
            "new_markets": [city for city in target_cities if city not in current_coverage_cities],
            "budget_available": budget_available,
            "priority_sectors": priority_sectors or [],
            "phases": self._calculate_expansion_phases(target_cities, current_coverage_cities, budget_available),
            "created_at": __import__('datetime').datetime.now()
        }
        
        self.expansion_plans.append(expansion_plan)
        return expansion_plan
    
    def _calculate_expansion_phases(self, target_cities, current_coverage, budget):
        """Calculate phased expansion approach"""
        new_markets = [c for c in target_cities if c not in current_coverage]
        phases = []
        
        if not new_markets:
            return [{"phase": 1, "action": "No expansion needed", "budget_allocated": 0, "timeline": "N/A"}]
        
        # Phase 1: Market research and entry
        phase1_budget = budget * 0.2 if budget else 0
        phases.append({
            "phase": 1,
            "action": "Market research, feasibility study, local partnerships",
            "budget_allocated": phase1_budget,
            "timeline": "3-6 months",
            "target_cities": new_markets[:1] if new_markets else []
        })
        
        # Phase 2: Service implementation
        remaining_budget = budget - phase1_budget
        phase2_budget = remaining_budget * 0.3 if remaining_budget else 0
        phases.append({
            "phase": 2,
            "action": "Service implementation, team recruitment, marketing launch",
            "budget_allocated": phase2_budget,
            "timeline": "6-12 months",
            "target_cities": new_markets[1:2] if len(new_markets) > 1 else []
        })
        
        # Phase 3: Consolidation and growth
        remaining_budget2 = remaining_budget - phase2_budget
        phase3_budget = remaining_budget2 * 0.5 if remaining_budget2 else 0
        phases.append({
            "phase": 3,
            "action": "Consolidation, optimization, expansion to remaining cities",
            "budget_allocated": phase3_budget,
            "timeline": "12-24 months",
            "target_cities": new_markets[2:] if len(new_markets) > 2 else []
        })
        
        return phases
    
    def plan_market_entry(self, target_segment, value_proposition, entry_barriers, mitigation_strategies, budget_required):
        """Create a market entry strategy"""
        entry_plan = {
            "entry_id": len(self.market_entries) + 1,
            "target_segment": target_segment,
            "value_proposition": value_proposition,
            "entry_barriers": entry_barriers,
            "mitigation_strategies": mitigation_strategies,
            "budget_required": budget_required,
            "timeline_estimate": self._estimate_entry_timeline(entry_barriers),
            "success_probability": self._calculate_success_probability(mitigation_strategies, entry_barriers),
            "created_at": __import__('datetime').datetime.now()
        }
        
        self.market_entries.append(entry_plan)
        return entry_plan
    
    def _estimate_entry_timeline(self, entry_barriers):
        """Estimate time to market entry based on barriers"""
        base_timeline = 6  # months
        barrier_multipliers = {
            "regulatory": 3,
            "competition": 2,
            "capital_requirement": 4,
            "technological": 2,
            "partnerships": 1
        }
        
        total_multiplier = 1
        for barrier_type in entry_barriers:
            if barrier_type in barrier_multipliers:
                total_multiplier *= barrier_multipliers[barrier_type]
        
        return max(base_timeline, base_timeline * total_multiplier)
    
    def _calculate_success_probability(self, mitigation_strategies, entry_barriers):
        """Calculate probability of successful market entry"""
        base_probability = 0.7  # 70% base probability
        
        # Penalty for each significant barrier
        penalty_per_barrier = 0.05
        adjusted_probability = base_probability - (len(entry_barriers) * penalty_per_barrier)
        
        # Bonus for strong mitigation strategies
        mitigation_bonus = min(len(mitigation_strategies) * 0.05, 0.15)
        adjusted_probability += mitigation_bonus
        
        return max(0.1, min(0.95, round(adjusted_probability, 2)))
    
    def plan_partnership(self, partner_type, partner_name, benefits, investment_required, expected_roi):
        """Create a partnership opportunity plan"""
        partnership = {
            "partnership_id": len(self.partnership_opportunities) + 1,
            "partner_type": partner_type,
            "partner_name": partner_name,
            "benefits": benefits,
            "investment_required": investment_required,
            "expected_roi": expected_roi,
            "timeline": self._estimate_partnership_timeline(investment_required, expected_roi),
            "status": "negotiation",
            "created_at": __import__('datetime').datetime.now()
        }
        
        self.partnership_opportunities.append(partnership)
        return partnership
    
    def _estimate_partnership_timeline(self, investment, roi):
        """Estimate partnership development timeline"""
        if roi and roi > 0.25:
            return "6-12 months"  # High ROI = faster partnership
        elif roi and roi > 0.15:
            return "12-18 months"
        else:
            return "18-36 months"
    
    def evaluate_growth_opportunity(self, opportunity_name, market_size, market_growth_rate, 
                                    current_market_share, potential_share, investment_required,
                                    time_to_profitability):
        """Evaluate a specific growth opportunity"""
        evaluation_score = self._calculate_opportunity_score(market_size, market_growth_rate, 
                                                                      potential_share, investment_required)
        evaluation = {
            "opportunity_name": opportunity_name,
            "market_size": market_size,
            "market_growth_rate": market_growth_rate,
            "current_market_share": current_market_share,
            "potential_market_share": potential_share,
            "investment_required": investment_required,
            "time_to_profitability_months": time_to_profitability,
            "addressable_market": market_size * potential_share,
            "annual_revenue_potential": market_size * potential_share * 0.1,  # Simplified 10% first year
            "payback_period_months": time_to_profitability,
            "evaluation_score": evaluation_score,
            "recommendation": "HIGHLY_RECOMMENDED" if evaluation_score >= 80 else
                              "RECOMMENDED" if evaluation_score >= 60 else
                              "CONDITIONAL",
            "evaluation_date": __import__('datetime').datetime.now()
        }
        
        return evaluation
    
    def _calculate_opportunity_score(self, market_size, market_growth_rate, potential_share, investment_required):
        """Calculate opportunity evaluation score (0-100)"""
        # Weighted components
        market_attractiveness = min(50, (market_size / 10000000) * 5 + market_growth_rate * 10)  # Normalized
        share_potential = min(30, potential_share * 100)  # Potential share percentage
        investment_efficiency = max(0, 20 - (investment_required / 100000) * 2)  # Inverse relationship with investment size
        
        total_score = market_attractiveness + share_potential + investment_efficiency
        return round(min(100, total_score), 2)
    
    def get_growth_dashboard(self):
        """Return comprehensive growth dashboard"""
        total_expansion_plans = len(self.expansion_plans)
        total_market_entries = len(self.market_entries)
        total_partnerships = len(self.partnership_opportunities)
        
        # Calculate overall growth metrics
        total_potential_revenue = 0
        for plan in self.expansion_plans:
            for phase in plan.get("phases", []):
                if phase.get("budget_allocated"):
                    total_potential_revenue += plan.get("budget_available", 0) * 0.3  # 30% revenue conversion assumption
        
        return {
            "agent_name": self.name,
            "expansion_plans_developed": total_expansion_plans,
            "market_entries_planned": total_market_entries,
            "partnership_opportunities": total_partnerships,
            "total_potential_revenue": round(total_potential_revenue, 2),
            "focus_market": self.market_focus,
            "status": self.status,
            "evaluation_date": __import__('datetime').datetime.now().strftime("%Y-%m-%d")
        }