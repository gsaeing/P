class FinancialPlanningAgent:
    def __init__(self):
        self.name = "FinancialPlanningAgent"
        self.budget_allocations = {}
        self.revenue_streams = {}
        self.profitability_metrics = {}
        self.cash_flow_projections = {}
        self.investment_portfolio = []
        self.debt_management = {}
        self.tax_planning = {}
        self.status = "initialized"
    
    def allocate_budget(self, department, amount, purpose="operations", priority="medium"):
        """Allocate budget to specific department with purpose and priority"""
        if department not in self.budget_allocations:
            self.budget_allocations[department] = 0
        
        # Check if amount would exceed reasonable limits
        previous = self.budget_allocations[department]
        self.budget_allocations[department] += amount
        
        allocation = {
            "department": department,
            "amount": amount,
            "cumulative": self.budget_allocations[department],
            "purpose": purpose,
            "priority": priority,
            "timestamp": __import__('datetime').datetime.now()
        }
        
        return allocation
    
    def add_revenue_stream(self, name, source, monthly_projection, stability_rating="medium"):
        """Add a revenue stream with projections"""
        self.revenue_streams[name] = {
            "source": source,
            "monthly_projection": monthly_projection,
            "stability_rating": stability_rating,
            "created_at": __import__('datetime').datetime.now()
        }
        return self.revenue_streams[name]
    
    def calculate_profitability(self, revenue, costs, category="general"):
        """Calculate profit margins and profitability metrics"""
        gross_profit = revenue - costs
        profit_margin = (gross_profit / revenue * 100) if revenue > 0 else 0
        
        metrics = {
            "revenue": revenue,
            "costs": costs,
            "gross_profit": gross_profit,
            "profit_margin": round(profit_margin, 2),
            "category": category,
            "calculation_date": __import__('datetime').datetime.now()
        }
        
        self.profitability_metrics[category] = metrics
        return metrics
    
    def project_cash_flow(self, months=12, monthly_revenue=None, monthly_expenses=None):
        """Generate cash flow projections"""
        if monthly_revenue is None:
            monthly_revenue = sum(
                rs["monthly_projection"] for rs in self.revenue_streams.values()
            )
        
        if monthly_expenses is None:
            # Estimate based on current budget allocations
            monthly_expenses = sum(
                ba["amount"] for ba in self.budget_allocations.values()
            ) / 12  # Annual budget spread monthly
        
        projections = []
        cumulative_cash = 0
        
        for month in range(1, months + 1):
            # Simple growth assumption of 2% per month
            growth_factor = 1 + (0.02 * month)
            proj_revenue = monthly_revenue * growth_factor
            proj_expenses = monthly_expenses * (1 + 0.01 * month)  # 1% inflation
            proj_cash_flow = proj_revenue - proj_expenses
            cumulative_cash += proj_cash_flow
            
            projections.append({
                "month": month,
                "projected_revenue": round(proj_revenue, 2),
                "projected_expenses": round(proj_expenses, 2),
                "projected_cash_flow": round(proj_cash_flow, 2),
                "cumulative_cash": round(cumulative_cash, 2)
            })
        
        self.cash_flow_projections = projections
        return projections
    
    def analyze_debt(self, principal, interest_rate, months, monthly_payment=None):
        """Analyze debt structure and payment schedule"""
        if monthly_payment is None:
            # Standard amortization calculation
            monthly_payment = principal * (interest_rate/12) * (1 + interest_rate/12)**months / ((1 + interest_rate/12)**months - 1)
        
        debt_analysis = {
            "principal": principal,
            "interest_rate": interest_rate,
            "months": months,
            "monthly_payment": round(monthly_payment, 2),
            "total_interest": round(monthly_payment * months - principal, 2),
            "total_payment": round(monthly_payment * months, 2),
            "status": "healthy" if monthly_payment < principal * 0.2 else "attention_needed"
        }
        
        self.debt_management[analysis["status"]] = debt_analysis
        return debt_analysis
    
    def optimize_tax_strategy(self, taxable_income, jurisdiction="Colombia"):
        """Optimize tax planning strategy"""
        # Colombia tax rates (simplified 2024)
        if jurisdiction == "Colombia":
            # First bracket: up to 10 SMMLV ~ 19%
            # Second bracket: 10-50 SMMLV ~ 28%
            # Third bracket: over 50 SMMLV ~ 33%
            
            # Simplified calculation
            tax_base = taxable_income
            if tax_base <= 100000000:  # ~10 SMMLV approximation
                tax_rate = 0.19
            elif tax_base <= 500000000:  # ~50 SMMLV approximation
                tax_rate = 0.28
            else:
                tax_rate = 0.33
            
            tax_liability = tax_base * tax_rate
            
            tax_plan = {
                "taxable_income": taxable_income,
                "jurisdiction": jurisdiction,
                "applicable_tax_rate": tax_rate,
                "tax_liability": round(tax_liability, 2),
                "strategy": "optimize_deductions" if tax_rate < 0.33 else "restructure_income",
                "assessment_date": __import__('datetime').datetime.now()
            }
            
            self.tax_planning[tax_plan["strategy"]] = tax_plan
            return tax_plan
        
        return {"error": f"Jurisdiction {jurisdiction} not fully configured"}
    
    def evaluate_investment(self, investment_amount, expected_return, risk_level, time_horizon_years):
        """Evaluate potential investment opportunities"""
        net_return = investment_amount * expected_return
        payback_period = investment_amount / expected_return if expected_return > 0 else float('inf')
        
        investment = {
            "investment_amount": investment_amount,
            "expected_return_rate": expected_return,
            "net_return": round(net_return, 2),
            "payback_period_years": round(payback_period / 12, 2) if payback_period != float('inf') else float('inf'),
            "risk_level": risk_level,
            "time_horizon_years": time_horizon_years,
            "roi": round((net_return / investment_amount) * 100, 2) if investment_amount > 0 else 0,
            "status": "approved" if expected_return >= 0.15 and risk_level in ["bajo", "medio"] else "review_required"
        }
        
        self.investment_portfolio.append(investment)
        return investment
    
    def get_financial_summary(self):
        """Return comprehensive financial summary"""
        total_budget = sum(self.budget_allocations.values()) if self.budget_allocations else 0
        total_projected_revenue = sum(
            rs["monthly_projection"] for rs in self.revenue_streams.values()
        ) if self.revenue_streams else 0
        
        # Calculate overall metrics
        total_profit = 0
        total_costs = 0
        for cat, metrics in self.profitability_metrics.items():
            total_profit += metrics["gross_profit"]
            total_costs += metrics["costs"]
        
        overall_margin = (total_profit / total_profit + total_costs * 0.5 if total_profit + total_costs > 0 else 0)
        
        return {
            "agent_name": self.name,
            "total_budget_allocated": round(total_budget, 2),
            "total_monthly_revenue_projected": round(total_projected_revenue, 2),
            "total_profit_generated": round(total_profit, 2),
            "overall_profit_margin": round(overall_margin, 2),
            "number_of_revenue_streams": len(self.revenue_streams),
            "number_of_budget_allocations": len(self.budget_allocations),
            "number_of_investments": len(self.investment_portfolio),
            "cash_flow_projections_available": len(self.cash_flow_projections) if self.cash_flow_projections else 0,
            "status": self.status
        }