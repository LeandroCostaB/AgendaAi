-- Tabela de Clientes
CREATE TABLE customers (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    company_id BIGINT NOT NULL,
    CONSTRAINT fk_customers_company FOREIGN KEY (company_id) REFERENCES companies(id)
);

-- Tabela de Agendamentos
CREATE TABLE appointments (
    id BIGSERIAL PRIMARY KEY,
    start_time TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    end_time TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    status VARCHAR(20) NOT NULL,
    observation VARCHAR(255),
    professional_id BIGINT NOT NULL,
    customer_id BIGINT NOT NULL,
    service_id BIGINT NOT NULL,
    company_id BIGINT NOT NULL,

    CONSTRAINT fk_app_professional FOREIGN KEY (professional_id) REFERENCES professionals(id),
    CONSTRAINT fk_app_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
    CONSTRAINT fk_app_service FOREIGN KEY (service_id) REFERENCES services(id),
    CONSTRAINT fk_app_company FOREIGN KEY (company_id) REFERENCES companies(id)
);