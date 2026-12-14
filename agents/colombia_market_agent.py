class ColombiaMarketAgent:
    def __init__(self):
        self.name = "ColombiaMarketAgent"
        self.market_data = {}
        self.insights = []
    
    def analyze_colombia_market(self, sector=None):
        base_data = {
            "general": {
                "gdp_growth": "2.5%",
                "inflation": "5.75%",
                "key_sectors": ["agriculture", "mining", "manufacturing", "services"],
                "trade_agreements": ["Pacific Alliance", "Mercosur association"]
            },
            "technology": {
                "adoption_rate": "72%",
                "startup_funding_2024": "$1.2B",
                "digital_transformation": "accelerating"
            },
            "agriculture": {
                "export_value": "$14B annually",
                "key_products": ["coffee", "flowers", "bananas", "palm oil"],
                "global_ranking": "2nd largest coffee exporter"
            },
            "energy": {
                "hydro_percentage": "70%",
                "oil_production": "800K barrels/day",
                "renewable_target": "70% by 2030"
            }
        }
        
        if sector and sector in base_data:
            self.market_data = base_data[sector]
            self._generate_insights(sector)
        else:
            self.market_data = base_data
            self._generate_insights("general")
        
        return self.market_data
    
    def _generate_insights(self, sector):
        self.insights = [
            f"Colombia {sector market shows strong growth potential}",
            "Middle class expansion driving consumption",
            "Strategic location for Latin American market access",
            "Government incentives for foreign investment"
        ]
        if sector != "general":
            self.insights.append(f"Sector-specific opportunities in {sector}")
    
    def get_report(self):
        return {
            "agent": self.name,
            "market_analysis": self.market_data,
            "key_insights": self.insights
        }