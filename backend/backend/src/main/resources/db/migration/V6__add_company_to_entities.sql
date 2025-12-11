-- 1. Limpar dados antigos que não possuem empresa (para não dar erro de constraint)
DELETE FROM professionals;
DELETE FROM services;

-- 2. Adicionar a coluna na tabela professionals
ALTER TABLE professionals ADD COLUMN company_id BIGINT NOT NULL;
ALTER TABLE professionals ADD CONSTRAINT fk_professionals_company FOREIGN KEY (company_id) REFERENCES companies(id);

-- 3. Adicionar a coluna na tabela services
ALTER TABLE services ADD COLUMN company_id BIGINT NOT NULL;
ALTER TABLE services ADD CONSTRAINT fk_services_company FOREIGN KEY (company_id) REFERENCES companies(id);