package com.agendaai.backend.domain.appointment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findAllByCompanyId(Long companyId);

    @Query("SELECT COUNT(a) > 0 FROM Appointment a " +
            "WHERE a.professional.id = :professionalId " +
            "AND a.status != 'CANCELED' " +
            "AND ((:startTime < a.endTime) AND (:endTime > a.startTime))")
    boolean existsConflict(
            @Param("professionalId") Long professionalId,
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime
    );
}
