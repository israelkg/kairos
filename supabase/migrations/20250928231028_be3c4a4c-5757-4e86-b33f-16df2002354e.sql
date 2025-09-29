-- Create tasks table
CREATE TABLE public.tasks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  project TEXT,
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'review', 'done')),
  estimated_time TEXT,
  tags TEXT[] DEFAULT '{}',
  due_date DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create studies table
CREATE TABLE public.studies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  total_lessons INTEGER DEFAULT 0,
  completed_lessons INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security (but allow all access for now since no auth)
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.studies ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations for now
CREATE POLICY "Allow all operations on tasks" ON public.tasks FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on studies" ON public.studies FOR ALL USING (true) WITH CHECK (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_tasks_updated_at
  BEFORE UPDATE ON public.tasks
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_studies_updated_at
  BEFORE UPDATE ON public.studies
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert some sample data
INSERT INTO public.tasks (title, description, project, priority, status, estimated_time, tags, due_date) VALUES
('Implementar checkout do e-commerce', 'Finalizar fluxo de pagamento com integração Stripe', 'E-commerce Principal', 'urgent', 'in_progress', '4h', ARRAY['work', 'frontend', 'payment'], '2024-01-15'),
('Estudar TypeScript Generics', 'Completar módulo 3 do curso de TypeScript avançado', 'Desenvolvimento Pessoal', 'high', 'todo', '1h 30m', ARRAY['study', 'typescript'], '2024-01-16'),
('Revisar projeto com colega', 'Code review do sistema de autenticação', 'Faculdade - Projeto Final', 'medium', 'todo', '45m', ARRAY['college', 'review'], '2024-01-17');

INSERT INTO public.studies (title, category, progress, total_lessons, completed_lessons) VALUES
('TypeScript Fundamentals', 'typescript', 75, 20, 15),
('React Advanced Patterns', 'react', 45, 16, 7),
('English Conversation', 'english', 60, 30, 18),
('Node.js APIs', 'backend', 30, 25, 8);