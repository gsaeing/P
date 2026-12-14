class EnterpriseAgent:
    def __init__(self, name, specialization):
        self.name = name
        self.specialization = specialization
    
    def execute(self, task):
        return f"{self.name} executing {task} in {self.specialization}"