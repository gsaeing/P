class WhatsAppBotMarketingAgent:
    def __init__(self, phone_number="573008587973", name="WhatsAppMarketingBot"):
        self.phone_number = phone_number
        self.name = name
        self.client = None
        self.campaigns = []
        self.message_templates = {}
        self.subscribers = {}
        self.status = "initialized"
        self.campaign_counter = 0
        
        # Plantillas de mensajes predefinidas para el sector
        self.templates = {
            "welcome": {
                "text": "¡Hola! Bienvenido a SAEING Soluciones Ambientales. Gracias por interactuar con nosotros. ¿En qué podemos ayudarte hoy?",
                "type": "welcome"
            },
            "service_offer": {
                "text": "🌿 *NUEVO SERVICIO DISPONIBLE*\n\nNos especializamos en Manejo Integral de Plagas con modelo BOT de inversión cero.\n\n• PTAR industrial y doméstica\n• Recirculación de agua ≥80%\n• Sustancias 100% biodegradables (EPA/INVIMA)\n• Telemetría y control de procesos\n\n¿Desea una cotización personalizada?\nResponda 'SI' o escriba 'COTIZAR'.",
                "type": "service_offer",
                "buttons": ["Solicitar Cotización", "Más Información", "Ver Casos Éxito"]
            },
            "follow_up": {
                "text": "Hola nuevamente! Recordamos que consultó sobre nuestros servicios de manejo integral de plagas. ¿Sigue interesado? ¿Tiene alguna pregunta específica? Estamos aquí para ayudarle.",
                "type": "follow_up"
            },
            "reminder": {
                "text": "⏰ *Recordatorio*: Tenemos una promoción especial válida hasta fin de mes para nuevos contratos de PTAR con modelo BOT (inversión cero). Aproveche esta oportunidad para optimizar sus operaciones ambientales.",
                "type": "reminder"
            },
            "thankyou": {
                "text": "¡Gracias por elegir SAEING! Valoramos su confianza. Para cualquier consulta adicional, estamos a su disposición. ¡Que tenga un excelente día!",
                "type": "thankyou"
            }
        }
    
    def set_client(self, client):
        """Set the WhatsApp client instance (Twilio, etc.)"""
        self.client = client
        self.status = "ready"
    
    def create_campaign(self, name, target_segment, messages, schedule=None):
        """Create a new marketing campaign"""
        self.campaign_counter += 1
        campaign = {
            "id": self.campaign_counter,
            "name": name,
            "target_segment": target_segment,
            "messages": messages,  # List of message templates or custom texts
            "schedule": schedule,  # datetime or None for immediate
            "status": "draft",
            "created_at": __import__('datetime').datetime.now(),
            "sent_count": 0,
            "success_count": 0,
            "fail_count": 0
        }
        self.campaigns.append(campaign)
        return campaign
    
    def add_subscriber(self, phone, segment, preferences=None):
        """Add a subscriber to campaign lists"""
        if phone not in self.subscribers:
            self.subscribers[phone] = {
                "segment": segment,
                "preferences": preferences or [],
                "subscribed_at": __import__('datetime').datetime.now(),
                "campaigns": []
            }
        return self.subscribers[phone]
    
    def send_message(self, phone, message_text, template_name=None):
        """Send a single message via WhatsApp"""
        if self.client:
            # Integración real con Twilio WhatsApp would go here
            message = {
                "to": phone,
                "body": message_text,
                "from": self.phone_number,
                "status": "sent" if self._simulate_send() else "failed"
            }
            return message
        return {"to": phone, "body": message_text, "from": self.phone_number, "status": "client_not_configured"}
    
    def _simulate_send(self):
        """Simulate message sending for demonstration"""
        return True  # In real implementation, this would call Twilio API
    
    def send_campaign(self, campaign_id):
        """Execute a marketing campaign"""
        campaign = [c for c in self.campaigns if c["id"] == campaign_id]
        if not campaign:
            return {"error": "Campaign not found"}
        
        campaign = campaign[0]
        campaign["status"] = "active"
        results = {
            "campaign_id": campaign_id,
            "campaign_name": campaign["name"],
            "total_recipients": len(self.subscribers),
            "messages_sent": 0,
            "successes": 0,
            "failures": 0,
            "details": []
        }
        
        for phone, subscriber in self.subscribers.items():
            # Filter by segment if campaign has target segment
            if campaign["target_segment"] and subscriber["segment"] != campaign["target_segment"]:
                continue
            
            for message in campaign["messages"]:
                result = self.send_message(phone, message["text"] if isinstance(message, dict) else message)
                results["messages_sent"] += 1
                
                if result["status"] == "sent":
                    results["successes"] += 1
                else:
                    results["failures"] += 1
                
                results["details"].append({
                    "phone": phone,
                    "message": message["text"][:50] + "..." if len(message["text"]) > 50 else message["text"],
                    "status": result["status"]
                })
        
        campaign["status"] = "completed"
        campaign["sent_count"] = results["messages_sent"]
        campaign["success_count"] = results["successes"]
        campaign["fail_count"] = results["failures"]
        
        return results
    
    def get_campaign_report(self, campaign_id):
        """Get report of campaign execution"""
        campaign = [c for c in self.campaigns if c["id"] == campaign_id]
        if not campaign:
            return {"error": "Campaign not found"}
        
        campaign = campaign[0]
        return {
            "campaign_id": campaign["id"],
            "campaign_name": campaign["name"],
            "status": campaign["status"],
            "target_segment": campaign["target_segment"],
            "created": campaign["created_at"],
            "total_messages": campaign["sent_count"],
            "success_rate": round((campaign["success_count"] / campaign["sent_count"] * 100) if campaign["sent_count"] > 0 else 0, 2),
            "failure_rate": round((campaign["fail_count"] / campaign["sent_count"] * 100) if campaign["sent_count"] > 0 else 0, 2)
        }
    
    def list_campaigns(self):
        """List all campaigns"""
        return self.campaigns
    
    def get_subscriber_count(self, segment=None):
        """Count subscribers, optionally filtered by segment"""
        if segment:
            return len([s for s in self.subscribers.values() if s["segment"] == segment])
        return len(self.subscribers)
    
    def get_system_status(self):
        """Return bot status and statistics"""
        return {
            "name": self.name,
            "phone_number": self.phone_number,
            "status": self.status,
            "total_subscribers": len(self.subscribers),
            "active_campaigns": len([c for c in self.campaigns if c["status"] == "active"]),
            "total_campaigns": len(self.campaigns),
            "templates_available": len(self.templates)
        }