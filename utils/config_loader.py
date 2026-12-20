class ConfigLoader:
    def load(self, config_path):
        """Load configuration from INI-style file"""
        try:
            with open(config_path, 'r') as f:
                config_text = f.read()
            return config_text
        except FileNotFoundError:
            return ""


# Example usage
if __name__ == "__main__":
    loader = ConfigLoader()
    config = loader.load('configs/enterprise.conf')
    print(f"Loaded config: {config[:50]}...")