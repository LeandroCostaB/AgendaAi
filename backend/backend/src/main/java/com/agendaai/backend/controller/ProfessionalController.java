package com.agendaai.backend.controller;

import com.agendaai.backend.domain.professional.Professional;
import com.agendaai.backend.domain.professional.ProfessionalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/professionals")
public class ProfessionalController {

    @Autowired
    private ProfessionalRepository repository;

    @PostMapping
    public Professional create(@RequestBody Professional professional) {
        return repository.save(professional);
    }

    @GetMapping
    public List<Professional> listAll() {
        return repository.findAll();
    }
}
