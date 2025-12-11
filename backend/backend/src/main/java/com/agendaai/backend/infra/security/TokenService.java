package com.agendaai.backend.infra.security;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.agendaai.backend.domain.user.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Service
public class TokenService {

    @Value("${api.security.token.secret}")
    private String secret;

    // Método que GERA o token (Cria o crachá)
    public String generateToken(User user) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(secret);
            return JWT.create()
                    .withIssuer("agenda-ai-api") // Quem emitiu
                    .withSubject(user.getEmail()) // Quem é o dono (salvamos o email)
                    .withExpiresAt(genExpirationDate()) // Validade
                    .sign(algorithm);
        } catch (JWTCreationException exception) {
            throw new RuntimeException("Erro ao gerar token JWT", exception);
        }
    }

    // Método que LÊ o token (Verifica se o crachá é verdadeiro)
    public String validateToken(String token) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(secret);
            return JWT.require(algorithm)
                    .withIssuer("agenda-ai-api")
                    .build()
                    .verify(token)
                    .getSubject(); // Retorna o email que estava escondido no token
        } catch (JWTVerificationException exception) {
            return ""; // Se for falso ou expirado, retorna vazio
        }
    }

    // Define que o token vale por 2 horas (fuso horário -03:00 Brasil)
    private Instant genExpirationDate() {
        return LocalDateTime.now().plusHours(2).toInstant(ZoneOffset.of("-03:00"));
    }
}
