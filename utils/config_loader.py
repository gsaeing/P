class ConfigLoader:
    def load(self, path):
        with open(path, 'r') as f:
            return f.read()