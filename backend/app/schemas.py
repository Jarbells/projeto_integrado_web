from pydantic import BaseModel
from typing import Optional, List
from datetime import date

# --- 1. User ---
class UserCreate(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    class Config:
        from_attributes = True  # <--- Mudou aqui (antes era orm_mode)

class Token(BaseModel):
    access_token: str
    token_type: str

# --- 2. Disciplina ---
class DisciplinaBase(BaseModel):
    nome: str
    codigo: str
    carga_horaria: int

class DisciplinaCreate(DisciplinaBase):
    pass

class DisciplinaResponse(DisciplinaBase):
    id: int
    class Config:
        from_attributes = True # <--- Mudou aqui

# --- 3. Professor ---
class ProfessorBase(BaseModel):
    nome: str
    email: str
    cpf: str
    telefone: Optional[str] = None

class ProfessorCreate(ProfessorBase):
    pass

class ProfessorResponse(ProfessorBase):
    id: int
    class Config:
        from_attributes = True # <--- Mudou aqui

# --- 4. Turma ---
class TurmaBase(BaseModel):
    codigo_turma: str
    semestre: str
    disciplina_id: Optional[int] = None
    professor_id: Optional[int] = None

class TurmaCreate(TurmaBase):
    pass

class TurmaResponse(TurmaBase):
    id: int
    disciplina: Optional[DisciplinaResponse] = None 
    professor: Optional[ProfessorResponse] = None
    class Config:
        from_attributes = True # <--- Mudou aqui

# --- 5. Aluno ---
class AlunoBase(BaseModel):
    nome: str
    matricula: str
    email: str
    cpf: str
    data_nascimento: Optional[date] = None
    turma_id: Optional[int] = None

class AlunoCreate(AlunoBase):
    pass

class AlunoResponse(AlunoBase):
    id: int
    turma: Optional[TurmaResponse] = None
    class Config:
        from_attributes = True # <--- Mudou aqui
