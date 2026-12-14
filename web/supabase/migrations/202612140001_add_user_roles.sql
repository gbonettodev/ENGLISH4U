ALTER TABLE public.usuarios
  ADD COLUMN IF NOT EXISTS papel varchar(20) NOT NULL DEFAULT 'aluno';

ALTER TABLE public.usuarios
  DROP CONSTRAINT IF EXISTS usuarios_papel_check;

ALTER TABLE public.usuarios
  ADD CONSTRAINT usuarios_papel_check CHECK (papel IN ('aluno', 'admin'));

CREATE INDEX IF NOT EXISTS usuarios_papel_idx ON public.usuarios (papel);

-- Permite ao backend promover a conta administrativa configurada pelo ambiente.
GRANT UPDATE ON TABLE public.usuarios TO service_role;
