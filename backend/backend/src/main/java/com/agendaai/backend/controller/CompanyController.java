package com.agendaai.backend.controller;

import com.agendaai.backend.domain.company.Company;
import com.agendaai.backend.domain.company.CompanyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/companies")
public class CompanyController {

    @Autowired
    private CompanyRepository repository;

    @PostMapping
    public Company create(@RequestBody Company company) {
        return repository.save(company);
    }

    @GetMapping
    public List<Company> listAll() {
        return repository.findAll();
    }
}
