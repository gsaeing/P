class ColombiaMarketAgent:
    def __init__(self):
        self.name = "ColombiaMarketAgent"
        self.market_data = {}
        self.insights = []
        self.sector_analysis = {}
        self.investment_opportunities = []
        self.last_analysis = None
    
    def analyze_colombia_market(self, sector=None, depth="standard"):
        """Analyze Colombian market by sector with configurable depth"""
        base_data = {
            "general": {
                "gdp_growth": "2.5% (2024 est.)",
                "inflation": "5.75% (target)",
                "key_sectors": ["agriculture", "mining", "manufacturing", "services"],
                "trade_agreements": ["Pacific Alliance", "Mercosur association"],
                "population": "51 million",
                "gdp": "$370B (nominal)"
            },
            "technology": {
                "adoption_rate": "72% internet penetration",
                "startup_funding_2024": "$1.2B",
                "digital_transformation": "accelerating post-pandemic",
                "key_hubs": ["Bogotá", "Medellín", "Cali"],
                "e_commerce_growth": "15% annual"
            },
            "agriculture": {
                "export_value": "$14B annually",
                "key_products": ["coffee", "flowers", "bananas", "palm oil"],
                "global_ranking": "2nd largest coffee exporter worldwide",
                "cultivated_area": "9.8M hectares",
                "rural_population": "25% of total"
            },
            "energy": {
                "hydro_percentage": "70% of electricity matrix",
                "oil_production": "800K barrels/day",
                "renewable_target": "70% by 2030",
                "installed_capacity": "15GW",
                "gas_reserves": "~2Tcm proven"
            },
            "mining": {
                "coal_production": "~62M tons/year",
                "gold_output": "~60 tons/year",
                "emeralds": "World's largest producer",
                "mining_certifications": "SMR, environmental compliance required",
                "investment_incentives": "Tax holidays for exploration"
            }
        }
        
        self.sector_analysis = {}
        self.investment_opportunities = []
        
        if sector and sector in base_data:
            self.market_data = base_data[sector]
            self._generate_sector_insights(sector)
            self._identify_investment_opportunities(sector)
        else:
            # Analyze all sectors
            self.market_data = {}
            for s, data in base_data.items():
                if s != "general":
                    self.market_data[s] = data
                    self._generate_sector_insights(s)
                    self._identify_investment_opportunities(s)
            self.market_data["general"] = base_data["general"]
        
        self.last_analysis = {
            "timestamp": len(self._get_analysis_history()) + 1 if hasattr(self, '_analysis_history') else 1,
            "sector": sector or "all",
            "depth": depth
        }
        
        return self.market_data
    
    def _generate_sector_insights(self, sector):
        """Generate sector-specific insights"""
        insights_map = {
            "technology": [
                "High digital adoption creates SaaS opportunities",
                "Fintech growth driven by unbanked population (40%)",
                "AI and machine learning talent emerging in Bogotá/Medellín"
            ],
            "agriculture": [
                "Specialty coffee premium market expanding globally",
                "Flower export seasonality optimization opportunities",
                "Palm oil sustainability certification growing demand"
            ],
            "energy": [
                "Renewable energy tax incentives 2024-2027",
                "Grid modernization opportunities for private investment",
                "Hybrid renewable systems for remote operations"
            ],
            "mining": [
                "Green mining technologies adoption growing",
                "Gemstone (emerald) value-addition opportunities",
                "Responsible sourcing certification market demand"
            ]
        }
        
        self.sector_analysis[sector] = insights_map.get(sector, [
            f"General market insights for {sector}",
            "Regulatory framework improving",
            "Consumer middle class expanding 20% (2020-2024)"
        ])
    
    def _identify_investment_opportunities(self, sector):
        """Identify investment opportunities by sector"""
        opportunities_map = {
            "technology": [
                {"area": "B2B SaaS", "potential": "high", "investment": "$500K-$2M"},
                {"area": "Fintech infrastructure", "potential": "very_high", "investment": "$1M-$5M"},
                {"area": "AI-powered analytics", "potential": "high", "investment": "$500K-$3M"}
            ],
            "agriculture": [
                {"area": "Agri-tech traceability", "potential": "medium", "investment": "$200K-$1M"},
                {"area": "Export optimization", "potential": "high", "investment": "$1M-$3M"},
                {"area": "Sustainable certifications", "potential": "medium", "investment": "$100K-$500K"}
            ],
            "energy": [
                {"area": "Solar hybrid systems", "potential": "high", "investment": "$2M-$10M"},
                {"area": "Grid storage solutions", "potential": "medium", "investment": "$1M-$4M"},
                {"area": "Energy efficiency SaaS", "potential": "medium", "investment": "$200K-$800K"}
            ],
            "mining": [
                {"area": "Exploration tech", "potential": "high", "investment": "$5M-$20M"},
                {"area": "Equipment monitoring", "potential": "medium", "investment": "$500K-$2M"},
                {"area": "Sustainability compliance", "potential": "medium", "investment": "$200K-$1M"}
            ]
        }
        
        self.investment_opportunities = opportunities_map.get(sector, [])
    
    def get_report(self):
        """Generate comprehensive market analysis report"""
        return {
            "agent": self.name,
            "market_analysis": self.market_data or {},
            "sector_analysis": self.sector_analysis or {},
            "investment_opportunities": self.investment_opportunities or [],
            "insights": self.insights,
            "last_analysis": self.last_analysis
        }
    
    def get_summary_stats(self):
        """Get summary statistics for dashboard visualization"""
        if not self.market_data:
            return {"sectors_analyzed": 0, "total_value": 0, "growth_rate": "N/A"}
        
        total_sectors = len([k for k in self.market_data.keys() if k != "general"])
        total_gdp = 0
        
        # Estimate total from key metrics
        if "general" in self.market_data:
            gdp_str = self.market_data["general"].get("gdp", "0")
            try:
                total_gdp = float(gdp_str.replace("$", "").replace("B", "0").replace("M", "000000"))
            except:
                total_gdp = 0
        
        avg_growth = "2.5%"  # default
        if "general" in self.market_data:
            avg_growth = self.market_data["general"].get("gdp_growth", "2.5%")
        
        return {
            "sectors_analyzed": total_sectors,
            "estimated_gdp": total_gdp,
            "growth_rate": avg_growth,
            "last_analysis": self.last_analysis
        }