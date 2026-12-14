class EnterpriseAgent:
    def __init__(self, name, specialization, department):
        self.name = name
        self.specialization = specialization
        self.department = department
        self.metrics = {}
    
    def execute(self, task):
        return {
            "agent": self.name,
            "department": self.department,
            "task": task,
            "specialization": self.specialization,
            "status": "completed"
        }
    
    def report_metrics(self, key, value):
        if key not in self.metrics:
            self.metrics[key] = 0
        self.metrics[key] += value
        return self.metrics[key]