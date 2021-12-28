"""Registro y esquema del catálogo de números adimensionales (ES / EN).

Registry and schema for the dimensionless numbers catalog (ES / EN).
"""

import yaml
from pathlib import Path
from typing import List, Dict, Optional
from pydantic import BaseModel

class DimensionlessNumberSchema(BaseModel):
    id: str
    name: str
    definition: str
    variables: List[str]
    domain: str
    interpretation: str
    references: List[str]
    aliases: List[str] = []
    name_en: Optional[str] = None
    domain_en: Optional[str] = None
    interpretation_en: Optional[str] = None

class Registry:
    def __init__(self):
        self.dimensionless_numbers: Dict[str, DimensionlessNumberSchema] = {}
        # Auto-load the bundled catalog
        catalog_dir = Path(__file__).parent / "data"
        self.load_dimensionless(catalog_dir / "dimensionless.yaml")
        
    def load_dimensionless(self, path: Path):
        with open(path, 'r', encoding='utf-8') as f:
            data = yaml.safe_load(f)
            for item in data.get('dimensionless_numbers', []):
                num = DimensionlessNumberSchema(**item)
                self.dimensionless_numbers[num.id] = num

    def match_group(self, group_expression: str) -> List[DimensionlessNumberSchema]:
        """
        Matches a group expression against known numbers.
        (Implementation will use sympy to check algebraic equivalence).
        """
        # To be implemented
        return []

registry = Registry()
