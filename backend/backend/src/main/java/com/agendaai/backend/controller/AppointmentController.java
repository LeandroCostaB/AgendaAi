package com.agendaai.backend.controller;

import com.agendaai.backend.domain.appointment.AppointmentStatus;
import com.agendaai.backend.domain.appointment.Appointment;
import com.agendaai.backend.domain.appointment.AppointmentRepository;
import com.agendaai.backend.domain.service.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentRepository repository;

    @Autowired
    private ServiceRepository serviceRepository; // Precisamos buscar o serviço para ver a duração

    @PostMapping
    public Appointment create(@RequestBody Appointment appointment) {
        // 1. Validar se o serviço existe
        var servico = serviceRepository.findById(appointment.getService().getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Serviço não encontrado"));

        // 2. Calcular a hora do fim
        LocalDateTime dataFim = appointment.getStartTime().plusMinutes(servico.getDurationMinutes());
        appointment.setEndTime(dataFim);

        // --- NOVO: BLOQUEIO DE OVERBOOKING ---
        boolean existeConflito = repository.existsConflict(
                appointment.getProfessional().getId(),
                appointment.getStartTime(),
                dataFim
        );

        if (existeConflito) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe um agendamento neste horário!");
        }
        // -------------------------------------

        // 3. Status inicial
        appointment.setStatus(AppointmentStatus.SCHEDULED);

        return repository.save(appointment);
    }

    @GetMapping
    public List<Appointment> listAll() {
        return repository.findAll();
    }
}
