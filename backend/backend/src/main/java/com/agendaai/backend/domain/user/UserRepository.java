package com.agendaai.backend.domain.user;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.security.core.userdetails.UserDetails;

public interface UserRepository extends JpaRepository<User, Long> {
    // O Spring Security usa UserDetails, então retornamos isso
    UserDetails findByEmail(String email);
}
