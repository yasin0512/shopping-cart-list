from pydantic import BaseModel, Field

class ItemCreate(BaseModel):
    name:     str   = Field(..., min_length=1)
    price:    float = Field(..., gt=0)
    quantity: int   = Field(..., gt=0)

class ItemUpdate(BaseModel):
    quantity: int = Field(..., gt=0)

class ItemResponse(BaseModel):
    id:       int
    name:     str
    price:    float
    quantity: int
    subtotal: float
    class Config:
        from_attributes = True

class TotalResponse(BaseModel):
    total: float
