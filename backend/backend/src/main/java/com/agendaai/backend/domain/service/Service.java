package com.agendaai.backend.domain.service;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import com.agendaai.backend.domain.company.Company;

@Table(name = "services")
@Entity(name = "Service")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
public class Service {

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name; // Ex: "Corte Social"

    private String description; // Ex: "Corte na tesoura e máquina"

    @Column(nullable = false)
    private BigDecimal price; // Ex: 40.00 (Nunca use Double para dinheiro)

    @Column(nullable = false)
    private Integer durationMinutes; // Ex: 30 (minutos)

    private Boolean active = true;

    public Company getCompany() {
        return company;
    }

    public void setCompany(Company company) {
        this.company = company;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(Integer durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }
}
