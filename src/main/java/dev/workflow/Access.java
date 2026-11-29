package dev.workflow;

import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.util.HexFormat;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

final class Access {
    private Access() {}

    static void bearer(String configured, String supplied) {
        requireEnabled(configured);
        if (!equal("Bearer " + configured, supplied)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid worker or reader credential");
        }
    }

    static void signature(String configured, byte[] body, String supplied, String prefix) {
        requireEnabled(configured);
        try {
            var mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(configured.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            if (!equal(prefix + HexFormat.of().formatHex(mac.doFinal(body)), supplied)) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid webhook signature");
            }
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException("HMAC unavailable", e);
        }
    }

    private static void requireEnabled(String secret) {
        if (secret == null || secret.isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Integration is disabled");
        }
    }

    private static boolean equal(String first, String second) {
        return second != null && MessageDigest.isEqual(first.getBytes(StandardCharsets.UTF_8),
                second.getBytes(StandardCharsets.UTF_8));
    }

    static String required(String value, String name, int max) {
        if (value == null || value.isBlank() || value.length() > max) {
            throw bad("Invalid " + name);
        }
        return value;
    }

    static ResponseStatusException bad(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }

    static ResponseStatusException conflict(String message) {
        return new ResponseStatusException(HttpStatus.CONFLICT, message);
    }
}
