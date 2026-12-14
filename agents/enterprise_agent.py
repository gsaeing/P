class EnterpriseAgent:
    def __init__(self, name, specialization, department, 
                 capabilities=None, performance_metrics=None):
        self.name = name
        self.specialization = specialization
        self.department = department
        self.capabilities = capabilities or []
        self.performance_metrics = performance_metrics or {
            "tasks_completed": 0,
            "success_rate": 0.0,
            "average_execution_time": 0.0,
            "last_activity": None
        }
        self.task_history = []
        self.status = "idle"
    
    def execute(self, task):
        """Execute a task and return detailed result"""
        self.status = "working"
        
        # Simulate task execution
        execution_result = {
            "agent": self.name,
            "department": self.department,
            "task": task,
            "specialization": self.specialization,
            "status": "completed",
            "capabilities_used": [cap for cap in self.capabilities if cap in task.lower()]
        }
        
        # Update performance metrics
        self.performance_metrics["tasks_completed"] += 1
        self.performance_metrics["last_activity"] = task[:50] if task else None
        
        # Track task history
        self.task_history.append({
            "task": task,
            "result": execution_result,
            "timestamp": len(self.task_history) + 1
        })
        
        # Update success rate (simple moving average)
        total = self.performance_metrics["tasks_completed"]
        completed = sum(1 for t in self.task_history if t["result"]["status"] == "completed")
        self.performance_metrics["success_rate"] = round(completed / total, 2) if total > 0 else 0.0
        
        self.status = "idle" if execution_result["status"] == "completed" else "error"
        return execution_result
    
    def report_metrics(self, key, value):
        """Report custom metrics for the agent"""
        if key not in self.performance_metrics:
            self.performance_metrics[key] = 0
        self.performance_metrics[key] += value
        return self.performance_metrics[key]
    
    def add_capability(self, capability):
        """Add a new capability to the agent"""
        if capability not in self.capabilities:
            self.capabilities.append(capability)
            return True
        return False
    
    def get_performance_summary(self):
        """Get comprehensive performance summary"""
        return {
            "agent_name": self.name,
            "department": self.department,
            "specialization": self.specialization,
            "capabilities": self.capabilities,
            "performance_metrics": self.performance_metrics,
            "status": self.status,
            "total_tasks": len(self.task_history),
            "success_rate": self.performance_metrics.get("success_rate", 0.0)
        }