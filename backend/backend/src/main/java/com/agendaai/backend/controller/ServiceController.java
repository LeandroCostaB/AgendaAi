package com.agendaai.backend.controller;

import com.agendaai.backend.domain.service.Service;
import com.agendaai.backend.domain.service.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/services")
public class ServiceController {

    @Autowired
    private ServiceRepository repository;

    @PostMapping
    public Service create(@RequestBody Service service) {
        return repository.save(service);
    }

    @GetMapping
    public List<Service> listAll() {
        return repository.findAll();
    }
}
