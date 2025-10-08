package com.mini_project.user_api.Utility;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import com.mini_project.user_api.Entities.User;

public class JWTUtil {
    private static final String SECRET_KEY = "mySuperSecretKey12345withminimum256bitsforHS256"; // hardcoded secret
    private static final long EXPIRATION_TIME = 1000 * 60 * 60 * 5; // 5 hours

    public static String generateToken(User user) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("id", user.getId());
        claims.put("firstName", user.getFirstName());
        claims.put("lastName", user.getLastName());
        claims.put("email", user.getEmail());
        claims.put("role", user.getUserRole().name());

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(user.getEmail()) // subject = email
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(SignatureAlgorithm.HS256, SECRET_KEY.getBytes())
                .compact();
    }
}
